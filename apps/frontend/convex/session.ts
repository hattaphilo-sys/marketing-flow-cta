import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const start = mutation({
  args: {
    projectId: v.id("projects"),
    fingerprint: v.string(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("user_sessions")
      .withIndex("by_visitor", (q) => 
        q.eq("projectId", args.projectId).eq("visitorId", args.fingerprint)
      )
      .first();

    if (existing) {
      return { sessionId: existing._id, status: "returning" };
    }

    const sessionId = await ctx.db.insert("user_sessions", {
      projectId: args.projectId,
      visitorId: args.fingerprint,
      engagementScore: 0,
      history: [],
      status: "browsing",
    });

    return { sessionId, status: "new" };
  },
});
