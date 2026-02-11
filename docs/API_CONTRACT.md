# Interactive Marketing Flow (IMF) - API Contract

**Version**: 1.0.0 (Initial Draft)
**Status**: Draft
**Last Updated**: 2026-02-11

---

## 1. Architectural Principles (設計思想)

### 1-1. Dynamic FAQ Tree (動的生成アーキテクチャ)

本システムは「事前に定義された静的なフローチャート」を持ちません。
代わりに、**「Knowledge Base (知識)」と「Context (文脈)」に基づいて、AIがリアルタイムに『次の選択肢』と『回答』を生成**します。
これにより、メンテナンスコストを最小限に抑えつつ、ユーザーごとに最適化された無限の対話体験を提供します。

### 1-2. Headless Form & Strategy Pattern (柔軟なオファー判定)

メール登録後のリダイレクト先（オファー）は、固定URLではなく、**サーバーサイドでの動的判定（Strategy Pattern）**によって決定されます。
初期実装では「タグ/スコア閾値による単純分岐」を採用しますが、将来的な「ABテスト」や「複雑なロジック」への変更に耐えうるよう、判定ロジックはモジュール化されます。

### 1-3. Multi-Tenant & Device Adaptive (スケーラビリティ)

単一のアプリケーションインスタンスで複数のプロジェクト（テナント）をホストします。
デバイス判定（PC/Mobile）とプロジェクト設定（3D有無など）は、全てサーバーサイドまたはMiddleware層で解決し、クライアントには最適なリソースのみを提供します。

---

## 2. Type Definitions (型定義)

### Core Enums

```typescript
type DeviceType = "desktop" | "mobile";
type Role = "user" | "ai" | "system";
type ActionType = "select_option" | "view" | "conversion";
```

### Knowledge Base Item

AIが参照する知識データの最小単位。Markdown形式のテキスト推奨。

```typescript
interface KnowledgeItem {
  _id: Id<"knowledge_base">;
  projectId: Id<"projects">;
  category: string; // e.g. "pricing", "feature", "case_study"
  content: string; // Markdown text
  minEngagementScore?: number; // 閲覧に必要な最低関心スコア (0-100)
  embedding?: number[]; // Vector search embedding (Future use)
  metadata?: Record<string, any>; // 将来的な拡張用 (e.g. videoUrl)
}
```

### Session State

ユーザーの現在の状態。これをAIへのContextとして渡す。

```typescript
interface SessionState {
  sessionId: Id<"user_sessions">;
  visitorId: string;
  engagementScore: number; // 現在の関心スコア累積値
  tags: string[]; // 付与されたタグのユニークリスト

  // Dynamic Pricing Data
  collectedData?: {
    budget?: { amount: number; currency: string; raw: string }; // 予算感
    needs?: string[]; // ユーザーのニーズ/課題
    companySize?: string; // 規模感
  };

  history: ChatMessage[]; // 直近N件の会話履歴
}

interface ChatMessage {
  role: Role;
  content: string; // AI回答 or ユーザー選択肢ラベル
  timestamp: number;
  options?: SuggestionOption[]; // AIが生成した次の選択肢 (AI発言時のみ)
}

interface SuggestionOption {
  id: string; // 一時的なID (uuid等)
  label: string; // 表示ラベル
  predictedIntent: string; // この選択肢を選んだユーザーの意図 (AI分析用)
}
```

---

## 3. API Endpoints (Convex Functions)

### 3-1. Public Access (初期ロード)

#### `public:getProjectConfig` (Query)

プロジェクト設定と初期データの取得。

- **Args**: `{ slug: string }`
- **Returns**:
  - `config`: { theme, enable3D, aiModel }
  - `initialOptions`: InitialOption[] (最初の3択)
  - `projectId`: Id<"projects">

### 3-2. Session Management

#### `session:start` (Mutation)

セッションの開始。Visitor IDの発行または照合。

- **Args**: `{ projectId: Id<"projects">, fingerprint: string }`
- **Returns**: `{ sessionId: Id<"user_sessions">, status: "new" | "returning" }`

### 3-3. Chat Interaction (AI Core)

#### `chat:submitAction` (Action)

ユーザーが選択肢を選んだ際のアクション。AI推論を含むため `mutation` ではなく `action`。

- **Args**:
  - `sessionId`: Id<"user_sessions">
  - `selectedOption`: { label: string, intendedTags?: string[] } (選択された内容)
- **Process**:
  1.  `user_sessions` 更新 (履歴追加、スコア加算、タグ付与)。
  2.  `knowledge_base` 検索 (RAG: 現在の文脈 + スコアでフィルタリング)。
  3.  **AI Generation**:
      - ユーザーの選択に対する「回答」を生成。
      - 次の「3つの選択肢」を生成。
  4.  `interaction_logs` 記録。
- **Returns**:
  - `response`: { content: string, options: SuggestionOption[] }
  - `updatedScore`: number

### 3-4. Conversion (CTA)

#### `conversion:submitEmail` (Action)

メール登録とオファー判定。

- **Args**:
  - `sessionId`: Id<"user_sessions">
  - `email`: string
- **Process**: 2. **Dynamic Offer Strategy**: - ユーザーの `collectedData` (予算など) と `engagementScore` を分析。- ロジックに基づき「提示価格」を決定。- Stripe APIをコールし、該当金額での `Checkout Session` URLを生成。3. `user_sessions` ステータスを "converted" に更新。
- **Returns**:
  - `action`: "redirect"
  - `url`: string (Stripe Checkout URL or Custom Offer Page URL)

---

## 4. Error Handling & Guardrails

### AI Guardrails

- **Response Format**: 必ず `JSON Mode` を強制し、決められたスキーマ (`{ answer: string, next_options: [] }`) で出力させることで、フォーマット崩れを防ぐ。
- **Content Filtering**: `knowledge_base` にない情報は回答しないようシステムプロンプトで制御 ("Answer strictly based on the provided context")。
- **Fallback**: AI APIエラー時やタイムアウト時は、事前に用意された「デフォルトの回答・選択肢」を表示する安全装置を実装。

### Rate Limiting

- 1セッションあたりの最大アクション数を制限し、APIコストの暴走を防ぐ。

---

## 5. Future Scalability (拡張性の担保)

- **Model Agnostic**:
  - AI呼び出し層をインターフェース化 (`AIProvider`) し、OpenAI以外のモデル（Anthropic, Google）へ差し替え可能にする。
- **Flexible Logic**:
  - オファー判定ロジックは単なる関数として切り出し、将来的に「機械学習モデルによる判定」や「外部APIによる判定」に置き換え可能な構造にする。
