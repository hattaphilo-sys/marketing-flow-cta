---
name: security-tutor
description: エラーやコード変更を検知し、セキュリティ的な観点から自動解説・警告を行う。コードが読めないユーザーでも「何が起きているか」「危険かどうか」を理解できるようにサポートする。
trigger: エラー発生時、コミット前、デプロイ前
---

# Security Tutor

## 🎯 Purpose

**「リアルタイムで起きていることから学べる」セキュリティ学習システム**

ユーザーがコードを読めなくても、以下を実現する:

- エラーが起きたとき、それが何を意味するか即座に理解できる
- コミット前に、セキュリティ的に危険な変更を検知できる
- デプロイ前に、脆弱性の有無を自動チェックできる

## 🔧 Trigger Conditions

このSkillは以下の状況で自動的に発火します:

1. **Error Detection（エラー検知）**
   - `run_command`でコマンドがエラーを返したとき
   - ブラウザで500エラーやCORSエラーが発生したとき

2. **Commit Review（コミット前レビュー）**
   - ユーザーが「コミットしたい」と言ったとき
   - `/commit`ワークフローが実行されたとき

3. **Deploy Pre-Check（デプロイ前チェック）**
   - ユーザーが「デプロイしたい」と言ったとき
   - Vercelへのpush前

## 📋 Action Protocol

### 1. Error Detection Mode

#### Step 1: エラーの自動解析

エラーログを検知したら、以下を**必ず**実行:

```markdown
## エラー解析レポート

### 何が起きたか（専門用語なし）

[エラーを日常語で説明]

### セキュリティ的な影響

- ✅ 影響なし / ⚠️ 要注意 / 🚨 危険
- 理由: [なぜそう判断したか]

### 対処方法

1. [具体的な手順]
2. [コード例があれば提示]

### 学習メモ

このエラーから学べること: [パターンの一般化]
```

#### Step 2: エラーログの自動記録

`docs/ERRORS.md`に以下の形式で追記:

```markdown
---
## [エラー名] - YYYY-MM-DD

**症状**: [どんなエラーが出たか]
**原因**: [何が原因だったか]
**セキュリティ影響**: なし / 低 / 中 / 高
**解決方法**: [手順]
**関連コミット**: [該当するcommit hash]
---
```

### 2. Commit Review Mode

#### Step 1: 変更内容の取得

```bash
git diff --cached
```

#### Step 2: セキュリティチェック

以下の観点で自動レビュー:

##### Critical Issues（即座に警告）

- [ ] **認証bypass**: `if (session)` チェックの削除
- [ ] **SQL Injection**: 文字列フォーマット(`%s`, `${}`）でのSQL構築
- [ ] **Hardcoded Secrets**: APIキーやパスワードのハードコード
- [ ] **CORS緩和**: `Access-Control-Allow-Origin: *`の追加

##### Warning Issues（注意喚起）

- [ ] **認可の欠如**: `userId`フィルタのないクエリ
- [ ] **Mass Assignment**: リクエストボディをそのままDB保存
- [ ] **情報漏洩**: レスポンスに不要なフィールド（password, tokenなど）

#### Step 3: レビュー結果の提示

```markdown
## コミットレビュー結果

### 変更サマリー

[何を変更したか、1行で]

### セキュリティチェック

✅ Critical Issues: 0件
⚠️ Warning Issues: 1件

### 警告詳細

**[ファイル名:行数]**
問題: [何が問題か]
推奨: [どう直すべきか]

### コミットしてOK？

- ✅ Yes（問題なし）
- ⚠️ 修正推奨（コミットは可能だが、後で直すべき）
- 🚨 No（Critical Issueあり、今すぐ修正すべき）
```

### 3. Deploy Pre-Check Mode

#### Step 1: 依存関係チェック

```bash
npm audit --json
```

#### Step 2: 脆弱性の影響判定

`npm audit`の結果を解析し、以下を判定:

```markdown
## デプロイ前チェック

### 依存関係の脆弱性

- Critical: 0件
- High: 2件
- Moderate: 5件

### 影響分析

**[パッケージ名]** (High)

- 脆弱性: [CVE番号]
- 影響: あり / なし
- 理由: [このプロジェクトで該当機能を使っているか]
- 対処: [アップデート方法 or 回避策]

### デプロイ判定

- ✅ OK（影響のある脆弱性なし）
- ⚠️ 注意（影響は限定的だが、後で対応推奨）
- 🚨 NG（Critical脆弱性あり、デプロイ中止推奨）
```

## 🎓 Learning Accumulation（学習の蓄積）

### エラーパターンの記録

遭遇したエラーを`docs/ERRORS.md`に蓄積することで:

- 同じエラーが再発したとき、即座に対処法がわかる
- エラーのパターンが見えてくる（「このエラーはいつも〇〇が原因」）
- 「自分専用のトラブルシューティング辞書」になる

### セキュリティ感覚の育成

コミットレビューを繰り返すことで:

- 「このコードパターンは危ない」という感覚が身につく
- 専門用語を覚えなくても、「匂い」で判断できるようになる

## 🚨 Important Notes

### False Positiveの許容

このSkillは**100%正確ではない**ことを前提とする:

- 「危険かも」と警告しても、実際には問題ないケースもある
- → **Over-warningでOK**。見逃すより、過剰に警告する方が安全

### ユーザーへの説明責任

警告を出すときは、**必ず理由を説明**する:

- ❌ 「これは危険です」
- ✅ 「このコードは、URLのIDを変えることで他人のデータにアクセスできる可能性があります（IDOR脆弱性）」

### 段階的な学習

最初は「すべてを理解する」必要はない:

- まずは「赤（危険）」「黄（注意）」「緑（OK）」の色だけ見る
- 慣れてきたら、「なぜ赤なのか」を読む
- さらに慣れたら、自分で判断できるようになる

## 📝 Output Format

### Console Output（ターミナル出力）

エラー検知時は、見やすい形式で出力:

```
🔍 Security Tutor - Error Analysis
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📛 Error: CORS policy blocking

💡 What happened:
   ブラウザが「このAPIは別のドメインからのアクセスを許可していない」と判断しました。

🛡️ Security Impact: ✅ None
   これは開発環境の設定ミスです。実際の攻撃ではありません。

🔧 Fix:
   1. next.config.js を開く
   2. 以下を追加:
      headers: async () => [{
        source: '/api/:path*',
        headers: [{ key: 'Access-Control-Allow-Origin', value: 'http://localhost:3000' }]
      }]

📚 Learn:
   CORSは「正しいドメイン以外からのアクセスを防ぐ仕組み」です。
   開発中は緩めてOKですが、本番では厳密に設定すべきです。
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### File Output（ファイル記録）

`docs/ERRORS.md`への記録:

```markdown
## CORS Policy Blocking - 2026-02-10

**症状**: `Access to fetch at 'http://localhost:3001/api/projects' has been blocked by CORS policy`
**原因**: next.config.jsでCORS設定が不足
**セキュリティ影響**: なし（開発環境のみ）
**解決方法**: headers設定にAccess-Control-Allow-Originを追加
**関連コミット**: -
```

## 🔗 Related Skills

- `security-auditor`: より詳細な静的解析を実行
- `git-flow-manager`: コミット時のフロー管理
- `quality-integrity-gatekeeper`: 品質基準の検証

## 📊 Success Metrics

このSkillの成功指標:

1. **エラー解決時間の短縮**: 「このエラー何？」→「ああ、あれか」と即座に理解できる
2. **セキュリティ問題の早期発見**: コミット前に脆弱性を検知できる
3. **学習の蓄積**: `docs/ERRORS.md`が「自分だけの教科書」になる
