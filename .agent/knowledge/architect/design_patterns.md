# SaaS Design Patterns & Best Practices (2026)

スケーラブルで堅牢なSaaSプロジェクトを構築するための標準パターン集です。

## 1. Authentication & Authorization

- **Clerk First**: ユーザー管理、セッション、MFA、組織（Orgs）管理が必要な場合は Clerk を優先。Next.js との親和性が極めて高い。
- **Supabase Auth**: DB（Supabase）との密な連携（RLS）が必要な場合や、コストを抑えたい場合に採用。
- **RBAC (Role Based Access Control)**: 管理者、メンバー、ゲストなどの権限管理は、DBレベル（RLS）とアプリケーションレベルの両方で二重に検証せよ。

## 2. Billing & Subscription (Stripe)

- **Webhook Integrity**: `stripe-signature` ヘッダーを必ず検証し、不正な通知を拒否せよ。
- **Idempotency**: Webhookの再送に備え、処理済みイベントIDの記録等で冪等性を担保せよ。
- **Price ID Management**: 環境変数（`.env`）で Stripe Price ID を管理し、開発/本番の切り替えを容易にせよ。

## 3. Data Modeling & API Contract

- **Normalized Schema**: DBは第3正規形を基本としつつ、読み込み頻度が高い場合はマテリアライズドビュー等を検討せよ。
- **Contract-Driven**: `API_CONTRACT.md` を唯一の正解とし、FE/BE間のコミュニケーションギャップをゼロにせよ。
- **Strict Typing**: 全てのスキーマに Zod 等のバリデーションを適用し、予期せぬデータ型の混入を許さない。

## 4. Search & Performance

- **Full Text Search**: Postgres (Supabase) の GIN インデックスや Convex の search 用インデックスを適切に設定せよ。
- **Caching**: 読み取り頻度の高いデータは Convex の Reactive Caching や Vercel Data Cache を活用せよ。
