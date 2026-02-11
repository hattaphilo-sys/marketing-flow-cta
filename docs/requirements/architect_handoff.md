# Architect Handoff: Interactive Marketing Flow (IMF)

**概要**:
このドキュメントは、要件定義フェーズで決定された「Interactive Marketing Flow (IMF)」の設計・実装方針を、アーキテクト（次のフェーズ担当者）へ正確に引き継ぐためのものです。

---

## 1. プロダクトの核 (Core Concept)

### コンセプト: "Dynamic FAQ Tree" (動的FAQツリー)

ユーザーはテキスト入力を行わず、**クリック（選択肢）のみ**で対話を進める。
AIはユーザーの選択（関心）に基づき、**「次に知りたいであろう質問（選択肢）」と「回答」をリアルタイムに生成・提示**する。
最終的に、蓄積された関心データ（ログ）に基づいて最適なオファー（CTA）へ誘導する。

### ユーザー体験 (UX)

1.  **Entry**: 固定の3択（例: 料金、機能、事例）からスタート。
2.  **Interaction**:
    - ユーザー: クリックのみ。
    - システム: AIが回答を生成し、さらなる深掘り質問（Next Options）を3つ提示。
    - **"Infinite Suggestion"**: ユーザーの関心が尽きるまで、AIが無限に質問を提案し続ける。
3.  **CTA / Offer**:
    - 一定のクリック数に達するか、関心が特定的になった時点で、強制的に「クロージングモード」へ移行。
    - メールアドレス入力フォーム（Headless）を表示。
    - 登録完了後、関心に基づいた**最適なオファーページへリダイレクト**（条件分岐）。
4.  **Multi-Device**:
    - PC: **Interactive 3D Space** (React Three Fiber)。
    - Mobile: **Chat UI** (Text-based)。
    - ※ サーバーサイドでデバイス判定し、リダイレクト。

---

## 2. アーキテクチャ決定事項 (Architectural Decisions)

### 2-1. アプリケーション構成

- **Single App / Dual Interface**:
  - 1つのNext.jsプロジェクト内に、`/immersive` (PC) と `/chat` (Mobile) を持つ。
  - **Middleware**: User-Agent判定による自動振り分け。
  - **Project-Based**: URLパス (`/p/{projectId}`) でプロジェクトを識別するマルチテナント構成。

### 2-2. データモデリング方針 (Schema Strategy)

**従来の静的フローチャート（Node/Edge）は廃止**。
代わりに以下の動的モデルを採用する。

- **Projects**: テナント管理。
- **KnowledgeBase**: 商品説明、FAQソース、料金表などの「テキストデータ」。AIのネタ帳。
- **InitialOptions**: 各プロジェクトの入口となる最初の3択。
- **UserSessions**: ユーザーごとの行動ログ。
  - `tags`: ["price_sensitive", "feature_security"] などの関心タグ。
  - `history`: 過去の選択パス。

### 2-3. テクノロジースタック

- **Frontend**: Next.js, React Three Fiber (Drei), Framer Motion
- **Backend / DB**: Convex (Realtime DB, Action, Scheduler)
- **Logic / AI**:
  - Convex ActionからOpenAI APIを呼び出し（Streaming Response）。
  - n8n: メール配信（Kit）やStripe連携のWebhook処理。
- **Payment / Mail**:
  - **Stripe**: Payment Links / Checkout。
  - **Kit (ConvertKit)**: リスト管理、一斉配信。

---

## 3. 未決・要検討事項 (To Do for Architect)

アーキテクトは以下のタスクから着手してください。

1.  **Schema Definition**:
    - `KnowledgeBase` の最適な粒度設計（Chunking Strategy）。
    - `UserSessions` における「関心タグの重み付けロジック」の設計。
2.  **AI System Prompt Strategy**:
    - 「回答」と「次の質問」をセットで生成させるプロンプトエンジニアリング。
    - ハルシネーションを防ぐためのGuardrails設計（JSON Modeの活用）。
3.  **Headless Form & Redirect Logic**:
    - メール登録後のサーバーサイド処理（タグ集計 → オファー判定 → リダイレクト）の実装設計。

---

**特記事項**:
ユーザー様は「Convexへのデータ投入（商品説明データ）」の設計を、**アーキテクトと一緒に画面を見ながら進めたい**と希望されています。
したがって、まずは**「Convex Schemaのドラフト（たたき台）」**を作成し、それを提示することから始めてください。
