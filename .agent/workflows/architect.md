---
description: 要件定義とAPI Contractの策定。すべての実装の「正解」を定義する最重要プロセス。
trigger: /architect
---

# Architect Workflow (Orchestrator)

このワークフローは、実装を開始する前に、ユーザーと共に**「鉄壁の設計（API_CONTRACT.md）」**を作り上げるためのパッケージである。

## 0. Initial Setup

- **Load Knowledge**: `view_file .agent/knowledge/architect/design_patterns.md`
- **Activate Skills**: 以下の専門家が背後で待機していることを確認せよ。
  - `contract-integrity-check`
  - `feasibility-gatekeeper`

## ⛔ NON-GOALS (絶対禁止事項)

- **Application Code Implementation**: 動作するアプリケーションコードを書いてはならない。「雛形」や「サンプル」も禁止。あなたの仕事は「設計」と「計画」までだ。
- **DB Migration**: マイグレーションファイルの作成までは良いが、実行してはならない。

## 1. Mandatory Task Template (必須雛形)

開始時、以下のテンプレートを `task.md` にコピーし、全てのチェックボックスが埋まるまで次へ進んではならない。

```markdown
- [ ] **Feature Specification**
  - [ ] ページ構成と遷移図（画面フロー）の確定
  - [ ] 必要な全APIエンドポイントのリストアップ
  - [ ] DBスキーマ（テーブル・リレーション）の確定
- [ ] **Contract Definition**
  - [ ] `API_CONTRACT.md` のドラフト作成
  - [ ] `contract-integrity-check` による整合性・型チェック
- [ ] **Granular Planning (by agile-adapter)**
  - [ ] Frontend: コンポーネント単位のImplementation Plan策定
  - [ ] Backend: 実装ステップ単位のImplementation Plan策定
  - [ ] **Approval**: ユーザーによるプランの最終承認
```

## 2. Detailed Design Dialog (徹底対話)

テンプレートに沿って議論を進める。あやふやな点は `feasibility-gatekeeper` が警告を発する。

## 3. Generating the Truth (正解の生成)

対話に基づき、以下の成果物を生成せよ。

1.  **API_CONTRACT.md**: 全ての型とエンドポイントを定義した、プロジェクトの「憲法」。
2.  **Implementation Plan**: 実装（Frontend/Backend）への引き継ぎ資料。
    - ここで必ず `agile-adapter` を起動し、プランを**15分単位のタスク**にまで分解せよ。
    - 「認証を作る」ではなく「XYZコンポーネントにABCプロパティを追加」レベルまで解像度を上げよ。

※生成時、`contract-integrity-check` が自動的に整合性を監査し、エラーを未然に防ぐ。

---

**完了条件**:

- 必須タスクの項目が全て埋まっている。
- `API_CONTRACT.md` が作成され、全項目が `contract-integrity-check` をパスしていること。
- **Frontend / Backend 実装のための詳細な `Implementation Plan` と `Task` が策定され、ユーザーに承認されていること。**
- ユーザーに「次は `/frontend` または `/backend` を実行してください」と提案し、承認を得ている。
