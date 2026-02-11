import { internalMutation } from "./_generated/server";

// Mock Data for seeding
const MOCK_PROJECT = {
  name: "Demo Project",
  slug: "demo",
  config: {
    themeColor: "#3b82f6",
    enable3D: true,
    aiModel: {
      provider: "openai",
      model: "gpt-3.5-turbo",
    },
    pricingUnlockThreshold: 50,
  },
};

const MOCK_KNOWLEDGE = [
  {
    category: "feature",
    content: "## Feature A\nThis is a revolutionary feature that solves user pain points.",
    minEngagementScore: 0,
  },
  {
    category: "pricing",
    content: "## Standard Plan\n$29/month. Includes basis features.",
    minEngagementScore: 50,
  },
];

const MOCK_OPTIONS = [
  {
    label: "機能について知りたい",
    impact: { tags: ["feature"], score: 10 },
  },
  {
    label: "料金プランを見る",
    impact: { tags: ["price"], score: 20 },
  },
  {
    label: "導入事例を見たい",
    impact: { tags: ["case_study"], score: 15 },
  },
];

export const seed = internalMutation({
  args: {},
  handler: async (ctx) => {
    // Check if project exists
    const existing = await ctx.db
      .query("projects")
      .withIndex("by_slug", (q) => q.eq("slug", MOCK_PROJECT.slug))
      .first();

    if (existing) {
      console.log("Seed: Project already exists.");
      return;
    }

    // 1. Create Project
    const projectId = await ctx.db.insert("projects", MOCK_PROJECT);

    // 2. Create Knowledge Base
    for (const item of MOCK_KNOWLEDGE) {
      await ctx.db.insert("knowledge_base", {
        projectId,
        ...item,
      });
    }

    // 3. Create Initial Options
    for (const item of MOCK_OPTIONS) {
      await ctx.db.insert("initial_options", {
        projectId,
        ...item,
      });
    }

    console.log("Seed: Completed successfully.");
  },
});
