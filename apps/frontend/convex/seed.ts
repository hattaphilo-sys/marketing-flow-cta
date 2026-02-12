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

const MOCK_PLANS = [
  {
    key: "starter",
    name: "Starter Plan",
    description: "個人やフリーランスに最適なスタータープラン。",
    price: 50000,
    features: ["基本機能へのアクセス", "メールサポート"],
    type: "one_time",
    recommendedFor: ["freelancer", "individual"],
  },
  {
    key: "growth",
    name: "Growth Plan",
    description: "成長中のスタートアップや小規模チーム向け。",
    price: 150000,
    features: ["優先サポート", "高度なアナリティクス", "チーム機能"],
    type: "one_time",
    recommendedFor: ["startup", "small_business"],
  },
  {
    key: "enterprise",
    name: "Enterprise Plan",
    description: "大規模な運用やカスタム要件に対応するプラン。",
    price: 300000,
    features: ["専任マネージャー", "カスタム統合", "SLA保証"],
    type: "one_time",
    recommendedFor: ["enterprise", "large_scale"],
  }
];

export const seed = internalMutation({
  args: {},
  handler: async (ctx) => {
    // Check if project exists
    const existing = await ctx.db
      .query("projects")
      .withIndex("by_slug", (q) => q.eq("slug", MOCK_PROJECT.slug))
      .first();

    // If project exists, we might still want to seed plans if they are missing.
    // However, for simplicity in this dev phase, if project exists, verify plans.
    let projectId;
    
    if (existing) {
      console.log("Seed: Project already exists. Checking for missing data...");
      projectId = existing._id;
    } else {
      // 1. Create Project
      projectId = await ctx.db.insert("projects", MOCK_PROJECT);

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
    }

    // 4. Upsert Plans (Ensure plans exist even if project existed)
    // Simplified: Check if any plan exists, if not add all. 
    // Ideally we check by key, but this is a dev seed.
    const plans = await ctx.db.query("plans").withIndex("by_project", q => q.eq("projectId", projectId)).collect();
    
    if (plans.length === 0) {
        console.log("Seed: Inserting plans...");
        for (const plan of MOCK_PLANS) {
            await ctx.db.insert("plans", {
                projectId,
                ...plan
            });
        }
    } else {
        console.log("Seed: Plans already exist.");
    }

    console.log("Seed: Completed successfully.");
  },
});
