# Frontend Onboarding Guide: Interactive Marketing Flow (IMF)

**Welcome to the Frontend Team!**
このドキュメントは、本プロジェクト（IMF）のフロントエンド実装を開始するための「羅針盤」です。
**「Mock-First Development（モック先行開発）」**を採用し、AI対話体験（UX）を最速で検証・洗練させることをミッションとします。

---

## 1. Project Overview (何を作るのか)

### Core Concept: "Dynamic FAQ Tree"

ユーザーは**クリックのみ**で対話を進めます。AIはユーザーの選択（関心）に基づき、**「次に知りたいであろう質問」と「回答」をリアルタイムに生成**します。

### Dual Interface (PC/Mobile)

- **PC**: `Three.js (R3F)` を使用した没入型3D空間。
- **Mobile**: `Framer Motion` を駆使した高レスポンスなチャットUI。
- ※ サーバーサイドでデバイス判定し、自動的にリダイレクトされます。

---

## 2. Tech Stack (技術環境)

### Core Framework

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS (Utility-First)

### Backend & State Management

- **Convex**: Realtime Database + Backend Functions.
  - `useQuery`: データの取得（リアルタイム更新）。
  - `useMutation/useAction`: ユーザー操作の送信。
  - **No Redux/Zustand**: 基本的にConvexの状態をS source of Truthとします。

### Libraries

- **3D**: `@react-three/fiber`, `@react-three/drei`
- **Animation**: `framer-motion` (UI transitions), `gsap` (Complex sequencing if needed)
- **Icons**: `lucide-react`

---

## 3. Directory Structure (ディレクトリ構成予定)

```bash
app/
  (public)
  layout.tsx       # Root Layout
  page.tsx         # LP / Top

  (protected)
  p/               # Project Routes (Multi-tenant)
    [projectId]/   # Project ID Scope
      layout.tsx   # Project Config Loader (Theme, etc.)
      immersive/   # PC: 3D Interface
        page.tsx
      chat/        # Mobile: Chat Interface
        page.tsx

components/
  immersive/       # 3D Related Components
    Scene.tsx
    Avatar.tsx
    Bubble.tsx
  flow/            # Chat UI Components
    ChatList.tsx
    OptionButton.tsx
    TypingIndicator.tsx
  shared/          # Common UI
    Button.tsx
    GlassCard.tsx  # Glassmorphism container

convex/
  schema.ts        # Database Definition
  chat.ts          # AI Interaction Logic
  session.ts       # User State Management
```

---

## 4. Development Workflow (開発の流れ)

### Phase 1: Mock Implementation (Day 1-2)

**最優先フェーズ**。バックエンドチーム（私）が用意した「ダミーデータ」を使用して、UIのアニメーションと遷移を作り込みます。

- **Goal**: 「ダミーの選択肢をクリックしたら、ダミーの回答と次の選択肢3つが表示される」動きを完成させる。
- **Action**: `convex/seed.ts` を実行し、ローカル環境に初期データを投入してください。

### Phase 2: AI Integration (Day 3)

実際にOpenAI APIを接続し、リアルなテキストが流れてくる状態でのUX調整を行います。

- **Check**: 「長文が来た時の改行崩れ」「生成待ち時間のLoading表示」などを重点的にテスト。

### Phase 3: Content Polish (Day 4)

ユーザー様と共に、本番用のコンテンツ（Knowledge Base）を投入し、最終的な見栄えを整えます。

---

## 5. Important Resources (資料リンク)

- **API Contract**: `docs/API_CONTRACT.md` (必須)
  - バックエンドとのインターフェース定義です。型定義はここに従ってください。
- **Schema Draft**: `docs/requirements/imf_schema_draft.ts`
  - データベースの構造（特に `user_sessions` の持ち方）を確認してください。
- **Architecture**: `docs/requirements/final_architecture_agreement.md`
  - なぜこの構成なのか？の背景を知りたい場合に参照。

---

## 6. Next Action

1.  `npm install` で依存関係を確認。
2.  `npx convex dev` でバックエンドを起動。
3.  **`components/flow/ChatList.tsx` のモック実装から開始してください。**
