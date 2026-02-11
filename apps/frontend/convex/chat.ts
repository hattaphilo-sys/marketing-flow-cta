import { action, query } from "./_generated/server";
import { internal } from "./_generated/api";
import { v } from "convex/values";

// Mock Query
export const getHistory = query({
  args: { sessionId: v.optional(v.id("user_sessions")) },
  handler: async (ctx, args) => {
    if (!args.sessionId) return [];
    
    // In a real app, we fetch from DB. 
    const session = await ctx.db.get(args.sessionId);
    return session?.history || [];
  },
});

export const submitAction = action({
  // ... (keep existing code)
  args: {
    sessionId: v.id("user_sessions"),
    selectedOption: v.object({
      label: v.string(),
      intendedTags: v.optional(v.array(v.string())),
      score: v.optional(v.number()), // Add score to args
    }),
  },
  handler: async (ctx, args) => {
    console.log("Chat Action Triggered:", args.selectedOption.label);

    // 1. Record User Action (Internal Mutation)
    await ctx.runMutation(internal.internal.session.addUserMessage, {
      sessionId: args.sessionId,
      content: args.selectedOption.label,
      impact: {
        score: args.selectedOption.score || 0,
        tags: args.selectedOption.intendedTags || [],
      }
    });

    // 2. Simulate AI Processing (Loading state in UI)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // 3. Generate Mock Response (Logic for Mock)
    // In real implementation, this calls OpenAI
    const mockResponses = [
      {
        content: `「${args.selectedOption.label}」ですね、承知しました。\n具体的にはどの点に興味がありますか？`,
        options: [
            { id: "opt-1", label: "機能の豊富さ", predictedIntent: "feature_details" },
            { id: "opt-2", label: "使いやすさ", predictedIntent: "ux_priority" },
            { id: "opt-3", label: "サポート体制", predictedIntent: "support" },
        ]
      },
      {
         content: "ありがとうございます。\nご予算感などは決まっていますでしょうか？",
         options: [
             { id: "opt-4", label: "月1万円以下", predictedIntent: "budget_low" },
             { id: "opt-5", label: "月5万円程度", predictedIntent: "budget_mid" },
             { id: "opt-6", label: "未定", predictedIntent: "budget_unknown" },
         ]
      }
    ];
    // Randomly pick one for variation
    const response = mockResponses[Math.floor(Math.random() * mockResponses.length)];

    // 4. Record AI Response (Internal Mutation)
    await ctx.runMutation(internal.internal.session.addAiMessage, {
        sessionId: args.sessionId,
        content: response.content,
        options: response.options,
    });

    return {
      content: response.content,
      options: response.options,
      updatedScore: 45, // This should ideally be fetched from updated session
    };
  },
});
