import { action, query } from "./_generated/server";
import { v } from "convex/values";

// Mock Query
export const getHistory = query({
  args: { sessionId: v.optional(v.id("user_sessions")) },
  handler: async (ctx, args) => {
    if (!args.sessionId) return [];
    
    // In a real app, we fetch from DB. 
    // For now, let's return a static mock if DB is empty or just return empty.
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
    }),
  },
  handler: async (ctx, args) => {
    console.log("Chat Action Triggered:", args.selectedOption.label);

    // Mock Response
    return {
      content: "これはダミーのコンベックス応答です。AIロジックはまだ実装されていません。",
      options: [
        { id: "opt-1", label: "さらに詳しく", predictedIntent: "detail" },
        { id: "opt-2", label: "別の話題へ", predictedIntent: "switch_topic" },
        { id: "opt-3", label: "終了する", predictedIntent: "exit" },
      ],
      updatedScore: 45,
    };
  },
});
