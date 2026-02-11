# Backend Security Checklist

バックエンド開発において、機能実装よりも優先されるべき安全性の基準です。

## 1. Secret Management

- **No Hardcoding**: APIキー、データベース接続文字列、秘密情報をコード内にハードコードすることを**厳禁**とする。
- **Environment Variables**: 必ず `.env` (Vercel/n8n 環境変数) を使用し、`.gitignore` で流出を阻止せよ。

## 2. Input Validation

- **Zod / Joi**: すべての外部入力（APIリクエスト、Webhook）に対して、サーバーサイドで厳格なスキーマ検証を行え。
- **Sanitization**: 文字列入力にはサニタイズを施し、SQLインジェクションや XSS 攻撃を未然に防ぐ。

## 3. API Integrity

- **CORS Policies**: 許可されたドメイン以外からのAPI呼び出しを拒絶せよ。
- **Rate Limiting**: 大量リクエストによるサービスダウンを防ぐため、適切にレート制限を設定せよ。

## 4. Audit & Logging

- **Critical Logs**: 重要な操作（ログイン成功/失敗、機密データアクセス、決済、削除）には必ずタイムスタンプ付きのログを残せ。
- **Security Headers**: `Helmet` 等を用いて不要なレスポンスヘッダーを削除し、サーバー情報を隠蔽せよ。
