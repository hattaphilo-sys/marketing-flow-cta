# Supabase Sentinel: Database & Security Best Practices

Supabase (PostgreSQL) における堅牢さとパフォーマンスを両立するための指針です。

## 1. RLS (Row Level Security) Performance

- **Avoid Heavy Joins in Policies**: RLSポリシー内での複雑なJOINは各行の判定ごとに実行され、深刻なパフォーマンス低下を招く。
- **Security Definer Functions**: 複雑な権限チェックは `security definer` 関数（権限を一時的に昇格して実行）にカプセル化し、その実行権限のみをポリシーで制御せよ。
- **Index for RLS**: ポリシーの `WHERE` 句で使用される列（特に関係性を持つID）には必ずインデックスを貼ること。

## 2. Secure Schema Design

- **Auth Syncing**: ユーザープロフィール等のテーブルを作成する場合、`auth.users` のトリガー関数を用いて自動同期させ、不整合を防ぐ。
- **Schema Separation**: APIに公開する `public` スキーマ以外に、内部処理用の `private` スキーマを活用して機密データを隠蔽せよ。

## 3. Advanced Query Patterns

- **Computed Columns**: よく使われる計算結果はビュー（View）や関数で提供し、クライアント側のロジックを簡素化せよ。
- **Full Text Search**: 文字列検索が必要な場合は Postgres の `to_tsvector` を活用し、`LIKE` 検索による全件走査を避けよ。

## 4. Environment Management

- **Connection Pooling**: サーバーレス環境（n8n, Vercel等）から接続する場合は、`Transaction` モードの接続プールを必ず使用し、最大接続数オーバーを防ぐ。
