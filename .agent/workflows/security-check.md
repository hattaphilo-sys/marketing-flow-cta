---
description: デプロイ前のセキュリティチェックを実行し、脆弱性の有無を確認
---

# Security Check Workflow

このワークフローは、デプロイ前に実行すべきセキュリティチェックを自動化します。

## 🎯 Goal

**「コードが読めなくても、セキュリティ的に問題ないか確認できる」**

## 📋 Workflow Steps

### Step 1: 環境確認

現在のプロジェクトディレクトリとブランチを確認します。

```bash
pwd
git branch --show-current
```

### Step 2: 依存関係の脆弱性チェック

// turbo

```bash
npm audit --json > /tmp/audit_result.json
```

結果を解析し、以下を判定:

- Critical/High脆弱性の有無
- 実際にプロジェクトで影響があるか
- 対処方法

### Step 3: コードの静的解析

// turbo

```bash
npm run lint
```

Lintエラーの中で、セキュリティに関連するものを抽出:

- 未使用の`import`（不要なコードは攻撃面を広げる）
- `any`型の乱用（型安全性の欠如）
- `console.log`の残存（機密情報の漏洩リスク）

### Step 4: 環境変数チェック

`.env`ファイルと`.env.example`を比較し、以下を確認:

- APIキーやシークレットがハードコードされていないか
- `.gitignore`に`.env`が含まれているか

```bash
grep -r "process.env" apps/web/app --include="*.ts" --include="*.tsx"
```

機密情報が直接コードに書かれていないかチェック。

### Step 5: セキュリティレポート生成

上記の結果をまとめて、以下の形式で報告:

```markdown
# セキュリティチェックレポート - YYYY-MM-DD

## 📊 総合判定

- ✅ デプロイOK
- ⚠️ 注意（影響は限定的）
- 🚨 デプロイ中止推奨

## 🔍 詳細

### 依存関係の脆弱性

- Critical: 0件
- High: 2件（影響なし）
- Moderate: 5件

詳細:

- [パッケージ名] (High): [CVE番号]
  - 影響: なし（該当機能は未使用）

### 静的解析

- エラー: 0件
- 警告: 3件
  - `apps/web/app/api/route.ts:15` - console.logが残っている

### 環境変数

- ✅ .envが.gitignoreに含まれている
- ⚠️ STRIPE_SECRET_KEYがコードに直接書かれている箇所あり
  - `apps/web/lib/stripe.ts:5`

## 💡 推奨アクション

1. console.logを削除
2. STRIPE_SECRET_KEYを環境変数に移行

## 🚀 Next Steps

- 修正が必要な場合: 上記を修正後、再度 `/security-check` を実行
- 問題なし: `git push` でデプロイ可能
```

### Step 6: エラーログの記録

チェック中に重要な問題が見つかった場合、`docs/ERRORS.md`に記録。

## 🎓 Usage

### 初回実行

```
/security-check
```

### デプロイ前の定期実行

毎週金曜日、または大きな変更をプッシュする前に実行することを推奨。

### CI/CD統合（将来）

GitHub Actionsで自動実行する場合:

```yaml
name: Security Check
on: [push]
jobs:
  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm audit
      - run: npm run lint
```

## 📝 Notes

- このワークフローは**デプロイを止めるものではない**。あくまで「警告」を出すだけ。
- 最終的な判断はユーザーに委ねる。
- 「完璧なセキュリティ」ではなく、「リスクの可視化」が目的。
