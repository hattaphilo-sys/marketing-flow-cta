import { internalMutation, internalQuery } from "../_generated/server";
import { v } from "convex/values";

/**
 * Add a user message to the session history and update engagement score.
 */
export const addUserMessage = internalMutation({
  args: {
    sessionId: v.id("user_sessions"),
    content: v.string(), // The label of the selected option
    impact: v.optional(v.object({
      score: v.number(),
      tags: v.array(v.string())
    })),
  },
  handler: async (ctx, args) => {
    const session = await ctx.db.get(args.sessionId);
    if (!session) throw new Error("Session not found");

    const newScore = session.engagementScore + (args.impact?.score || 0);

    await ctx.db.patch(args.sessionId, {
      engagementScore: newScore,
      history: [
        ...session.history,
        {
          role: "user",
          content: args.content,
          timestamp: Date.now(),
        },
      ],
    });
  },
});

/**
 * Add an AI message to the session history.
 */
export const addAiMessage = internalMutation({
  args: {
    sessionId: v.id("user_sessions"),
    content: v.string(),
    options: v.optional(v.array(v.object({
        id: v.string(),
        label: v.string(),
        predictedIntent: v.string(),
    }))),
  },
  handler: async (ctx, args) => {
    const session = await ctx.db.get(args.sessionId);
    if (!session) throw new Error("Session not found");

    await ctx.db.patch(args.sessionId, {
      history: [
        ...session.history,
        {
          role: "ai",
          content: args.content,
          timestamp: Date.now(),
          options: args.options,
        },
      ],
    });
  },
});

/**
 * Get session history for AI context.
 */
export const getHistory = internalQuery({
  args: {
    sessionId: v.id("user_sessions"),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const session = await ctx.db.get(args.sessionId);
    if (!session) return [];

    const limit = args.limit || 10;
    // Return last N messages
    return session.history.slice(-limit);
  },
});

/**
 * Update collected data (budget, needs, etc.) extracted by AI.
 */
export const updateCollectedData = internalMutation({
  args: {
    sessionId: v.id("user_sessions"),
    data: v.object({
        budget: v.optional(v.object({
            amount: v.number(),
            currency: v.string(),
            raw: v.string()
        })),
        needs: v.optional(v.array(v.string())),
        companySize: v.optional(v.string()),
    })
  },
  handler: async (ctx, args) => {
    const session = await ctx.db.get(args.sessionId);
    if (!session) throw new Error("Session not found");
    
    const current = session.collectedData || {};
    
    // Merge Needs
    const mergedNeeds = [
        ...(current.needs || []),
        ...(args.data.needs || [])
    ].filter((v, i, a) => a.indexOf(v) === i); // unique

    await ctx.db.patch(args.sessionId, {
        collectedData: {
            ...current,
            ...args.data,
            needs: mergedNeeds,
        }
    });

    // Log extraction
    await ctx.db.insert("interaction_logs", {
        sessionId: args.sessionId,
        projectId: session.projectId,
        type: "ai_data_extraction",
        payload: args.data,
        timestamp: Date.now(),
    });
  }
});
