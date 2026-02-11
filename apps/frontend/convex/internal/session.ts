import { internalMutation } from "../_generated/server";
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

    // TODO: Handle tags update (merge logic)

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
