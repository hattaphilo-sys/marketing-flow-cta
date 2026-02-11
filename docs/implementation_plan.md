# Implementation Plan: Interactive Marketing Flow

**Phase Strategy**:
実装開始時のボトルネック（「何のデータを出すか決まっていない」問題）を解消するため、**「Mock-First Development（モック先行開発）」**を採用します。
また、開発環境（`apps/frontend`）の構成における矛盾（`app` vs `src/app`）を解消し、堅牢な基盤を作ってから実装に入ります。

---

## 1. Development Phases (全体フロー)

### Phase 1: Environment Setup & Standardization (Day 1 - AM)

開発環境の正常化とConvexの導入。

- **Goal**:
  - `apps/frontend` のディレクトリ構造が `src/` ベースに統一されている。
  - `Convex` がインストールされ、プロジェクトに接続されている。
  - テストラン（`npm run dev`）でエラーが出ない。

### Phase 2: Mock Data & Scaffolding (Day 1 - PM)

UIコンポーネントの雛形作成とモックデータ投入。

- **Goal**:
  - 必要なコンポーネントディレクトリ (`src/components/...`) が作成されている。
  - DBにダミーデータが存在し、APIが「ダミー応答」を返せる状態にする。

### Phase 3: Logic & UI Implementation (Day 2-3)

AIロジックと画面の実装。

- **Goal**: 画面上で「ダミーの質問」をクリックすると、AIが「ダミーの回答」を生成して返す。
- **Checkpoint**: 実際に動くアプリ（内容はダミー）を触れる状態。

---

## 2. Granular Tasks (詳細タスク分解)

### 2-1. Project Rationalization (Frontend)

現状の `apps/frontend` には `app` と `src/app` が混在しており、設定も不完全です。これを標準的な構成に修正します。

- [ ] **Directory Cleanup**:
  - `apps/frontend/app` (root) の内容を `apps/frontend/src/app` に統合・移動し、ルートの `app` を削除。
- [ ] **TSConfig Update**:
  - `apps/frontend/tsconfig.json` の `paths` を `"@/*": ["./src/*"]` に変更し、`src` ディレクトリへのエイリアスを確立。
- [ ] **Convex Setup**:
  - `cd apps/frontend && npm install convex`
  - `npx convex dev` (ログインとプロジェクト初期化を実行)

### 2-2. Backend Skeleton (Convex)

- [ ] **Schema Definition**: `convex/schema.ts` の作成。
  - `projects`, `knowledge_base`, `user_sessions` テーブルの定義。
- [ ] **Seed Script**: `convex/seed.ts` の作成と実行。
  - ローカルDBにテスト用プロジェクトとFAQデータを投入。
- [ ] **API Stubs**:
  - `convex/chat.ts`: 固定のダミーレスポンスを返すアクションを作成。

### 2-3. UI Scaffolding & Mock (Frontend)

- [ ] **Component Structure**:
  - `src/components/flow/` (Chat UI)
  - `src/components/immersive/` (3D UI)
  - `src/components/shared/` (Common)
  - `src/lib/utils.ts` (Tailwind merge utility)
- [ ] **Mock Implementation**:
  - `src/components/flow/ChatList.tsx`: 配列データをマップして吹き出しを表示するだけのコンポーネント。
  - `src/app/page.tsx`: 上記コンポーネントを配置し、ConvexのQuery (`api.chat.getHistory` stub) を呼ぶ。

---

## 3. Verification Plan (検証計画)

### Automated Checks

- **Linter**: `npm run lint` でエラーが出ないこと。
- **Type Check**: `tsc --noEmit` で型エラーがないこと。

### Manual Verification (Browser Agent)

1. **Setup Check**:
   - `http://localhost:3000` にアクセスし、Next.jsのデフォルトページではなく、真っ白なキャンバスまたは作成したモックページが表示されること。
2. **Convex Connection**:
   - ブラウザのコンソールにConvex関連のエラー（WebSocket接続エラー等）が出ていないこと。
3. **Mobile View**:
   - ブラウザのレスポンシブモードでスマホ幅にし、レイアウトが崩れていないこと。

---

## 4. Q&A: コンテンツ投入のタイミング

> **Q. 商品内容（詳細・説明）はいつ考えるのがベストか？**
> **A. Phase 3（アプリが動くようになった後）です。**

まずは「器」を作ります。中身は後から入れます。
