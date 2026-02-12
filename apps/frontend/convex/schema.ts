import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // 1. Projects (Tenant Management)
  projects: defineTable({
    name: v.string(), // e.g. "Marketing Tool Alpha"
    slug: v.string(), // e.g. "tool-alpha" (URL用)
    
    // Config: プロジェクトごとの振る舞い設定
    config: v.object({
        themeColor: v.optional(v.string()), // UIテーマカラー
        enable3D: v.boolean(), // PCでの3D表示有無
        
        // AI Model Config (Project単位で切り替え可能に)
        aiModel: v.object({
            provider: v.string(), 
            model: v.string(),
        }),

        // 閾値設定: 何ポイント貯まれば「価格情報」を開示するか等
        pricingUnlockThreshold: v.optional(v.number()), 
    }),
  }).index("by_slug", ["slug"]),

  // 2. Knowledge Base (Structured AI Source)
  // 商品説明、FAQ、ベネフィットなどの知識データ
  knowledge_base: defineTable({
    projectId: v.id("projects"),
    category: v.string(), // e.g. "pricing", "feature"
    content: v.string(), // Markdown text
    minEngagementScore: v.optional(v.number()),
    embedding: v.optional(v.array(v.float64())), 
  }).index("by_project", ["projectId"]),

  // 3. Initial Options (Static Entry Points)
  // プロジェクトごとの「最初の3択」
  initial_options: defineTable({
    projectId: v.id("projects"),
    label: v.string(), // e.g. "機能について知りたい"
    impact: v.object({
        tags: v.array(v.string()), // ["feature_oriented"]
        score: v.number(),         // +10 (Interest Score)
    }),
  }).index("by_project", ["projectId"]),

  // 4. User Sessions (User Profile & State)
  user_sessions: defineTable({
    projectId: v.id("projects"),
    visitorId: v.string(), // Fingerprint
    engagementScore: v.number(),
    tagScores: v.optional(v.any()), // Map<string, number> as object
    
    // 対話履歴 (Context Window制限のため直近N件のみAIに渡す)
    history: v.array(v.object({
        role: v.string(), // "user" | "ai"
        content: v.string(),
        timestamp: v.number(),
        // AIからの提案オプション（AI発信時のみ）
        options: v.optional(v.array(v.object({
            id: v.string(),
            label: v.string(),
            predictedIntent: v.string(),
        }))),
    })),
    
    collectedData: v.optional(v.object({
        budget: v.optional(v.object({
            amount: v.number(),
            currency: v.string(),
            raw: v.string()
        })),
        needs: v.optional(v.array(v.string())),
        companySize: v.optional(v.string()),
    })),
    
    status: v.string(), // "browsing" -> "converted"
  }).index("by_visitor", ["projectId", "visitorId"]),

  // 5. Interaction Logs (Detailed Analytics)
  interaction_logs: defineTable({
    sessionId: v.id("user_sessions"),
    projectId: v.id("projects"),
    type: v.string(), // "click_option", "view_response", "stay_time"
    payload: v.any(), // Flexible payload
    timestamp: v.number(),
  }).index("by_session", ["sessionId"]),

  // 6. Plans (Product Offering)
  plans: defineTable({
    projectId: v.id("projects"),
    key: v.string(), // "basic", "standard", "business"
    name: v.string(), // "Basic Plan"
    description: v.string(),
    price: v.number(), // JPY
    stripePriceId: v.optional(v.string()), // For Stripe integration later
    features: v.array(v.string()),
    type: v.string(), // "subscription", "one_time"
    recommendedFor: v.optional(v.array(v.string())), // ["startup", "freelancer"]
  }).index("by_project", ["projectId"]),
});
