import { query } from "./_generated/server";
import { v } from "convex/values";

export const getProjectConfig = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const project = await ctx.db
      .query("projects")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first();

    if (!project) throw new Error("Project not found");

    const initialOptions = await ctx.db
      .query("initial_options")
      .withIndex("by_project", (q) => q.eq("projectId", project._id))
      .collect();

    return {
      config: project.config,
      initialOptions,
      projectId: project._id,
    };
  },
});
