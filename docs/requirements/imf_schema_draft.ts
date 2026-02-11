import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

/**
 * Interactive Marketing Flow (IMF) - Core Schema V2
 * 
 * ユーザーフィードバック（カテゴリ設計、スコアリング、アクセス制御）を反映
 */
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
        // e.g. { provider: "openai", model: "gpt-4o-mini" }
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
    
    // カテゴリ: 自由入力 (Free text) に変更。
    // プロジェクトごとに "pricing", "technical_specs", "case_study" 等を自由に定義可能。
    category: v.string(),
    
    // コンテンツ: Markdown形式推奨。
    // 箇条書きだけでなく、表や構造化データも可。ただし、1レコード＝1トピック（Chunk）推奨。
    content: v.string(),
    
    // アクセス制御: この情報にアクセスするために必要な「最低関心スコア」
    // 例: 50なら、関心スコアが50未満のユーザーにはこの情報は伏せられる（AIが回答しない）。
    minEngagementScore: v.optional(v.number()),

    // メタデータ: AI検索用 (Embedding等) の拡張性確保
    embedding: v.optional(v.array(v.float64())), 
  }).index("by_project", ["projectId"]),

  // 3. Initial Options (Static Entry Points)
  // プロジェクトごとの「最初の3択」
  initial_options: defineTable({
    projectId: v.id("projects"),
    label: v.string(), // e.g. "機能について知りたい"
    
    // この選択肢を選んだときに加算されるスコアとタグ
    // 単なるタグ付けだけでなく、興味の度合い（Weight）も記録
    impact: v.object({
        tags: v.array(v.string()), // ["feature_oriented"]
        score: v.number(),         // +10 (Interest Score)
    }),
  }).index("by_project", ["projectId"]),

  // 4. User Sessions (User Profile & State)
  // ユーザーの「状態」を管理
  user_sessions: defineTable({
    projectId: v.id("projects"),
    visitorId: v.string(), // Fingerprint
    
    // 現在のスコア（関心度）: 加算方式
    // e.g. 35 (これを基準に pricing 情報の開示判断やオファー判定を行う)
    engagementScore: v.number(),
    
    // タグごとのスコア詳細 (MapはおもいのでObjectで管理)
    // e.g. { "price": 10, "feature": 25, "security": 5 }
    tagScores: v.optional(v.any()), 
    
    // 対話履歴 (Context Window制限のため直近N件のみAIに渡す)
    history: v.array(v.object({
        role: v.string(), // "user" | "ai"
        content: v.string(),
        timestamp: v.number(),
    })),
    
    status: v.string(), // "browsing" -> "converted"
  }).index("by_visitor", ["projectId", "visitorId"]),

  // 5. Interaction Logs (Detailed Analytics)
  // 「いつ」「何を」「どれくらい見たか」を生ログとして保存
  // 判定ロジックの改善やABテスト分析に使用
  interaction_logs: defineTable({
    sessionId: v.id("user_sessions"),
    projectId: v.id("projects"),
    
    type: v.string(), // "click_option", "view_response", "stay_time"
    
    // 詳細データ
    payload: v.object({
        optionId: v.optional(v.string()),
        durationMs: v.optional(v.number()), // 滞在時間 (ミリ秒)
        scrollDepth: v.optional(v.number()), // スクロール率 (あれば)
    }),
    
    timestamp: v.number(),
  }).index("by_session", ["sessionId"]),
});
