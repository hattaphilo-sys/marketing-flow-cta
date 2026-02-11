# Git Workflow & Standards (Antigravity Edition)

このドキュメントは、Antigravityプロジェクトにおけるバージョン管理（Git）の標準運用ルール、概念定義、および具体的なワークフローを定義します。
技術的な正確さよりも、**「ビジネス上の安全性」と「開発の柔軟性」** を両立させることを目的としています。

---

## 1. Core Concepts (概念定義)

Gitの用語を「店舗経営」のメタファーで定義します。

| 用語               | 英語          | メタファー               | 意味・役割                                                                                                                                              |
| :----------------- | :------------ | :----------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Main Branch**    | `main`        | **お店のショーケース**   | **「正史」**。常に動作し、いつでも顧客に提供可能な状態のコード。直接編集は厳禁（ガラスケースを割る行為と同義）。                                        |
| **Feature Branch** | `feature/xxx` | **バックヤードの作業台** | **「パラレルワールド」**。`main` からコピーされた実験場。ここで何を壊しても正史には影響しない。作業完了後に統合（マージ）されるか、失敗して破棄される。 |
| **Commit**         | `commit`      | **作業日報（セーブ）**   | **「セーブポイント」**。作業の区切りで記録する。意味のある粒度で行い、後から「この時点に戻す」ことを可能にする。                                        |
| **Pull Request**   | `PR`          | **新商品の陳列申請**     | **「統合審査」**。作業台（Branch）で作った成果物を、ショーケース（main）に並べてよいか、人間に承認を求める手続き。                                      |
| **Merge**          | `merge`       | **陳列・公開**           | **「歴史の統合」**。承認されたPRを `main` に取り込む。この瞬間、実験が正史となる。                                                                      |

---

## 2. Antigravity Git Flow (標準ワークフロー)

AI（私）と人間（あなた）が協業するための、安全かつ高速なフローです。

### Phase 1: Preparation (Branching)

タスク着手時、AIは必ず `main` から新しいパラレルワールドを作成します。

1.  **Update**: `git checkout main` && `git pull` （正史を最新にする）
2.  **Branch**: `git checkout -b feature/[task-id]-[description]`
    - 例: `feature/01-setup-auth`, `feature/12-fix-login-bug`

### Phase 2: Implementation (Coding)

AIはこのブランチ内で自由に破壊・創造を行います。

1.  **Commit**: タスクの節目ごとにコミットします。
    - 形式: `[Type] Subject` (例: `feat: add login screen`, `fix: convex connection error`)
2.  **Push**: 作業ブランチの内容をGitHub（クラウド）へ保存します。
    - `git push origin feature/xxx`

### Phase 3: Verification (PR)

実装完了後、AIは以下を行います。

1.  **Test**: E2Eテストを実施し、動くことを確認。
2.  **Open PR**: GitHub上で `feature/xxx` から `main` への Pull Request を作成（または作成依頼）。
3.  **Report**: 動画やスクショと共に「マージして良いですか？」と人間に報告。

### Phase 4: Approval (Merge)

**人間の出番です。**

1.  **Review**: 報告内容とコード（必要であれば）を確認。
2.  **Merge**: GitHub上で「Merge Pull Request」ボタンを押す。
    - これが「品質保証」の最終ゲートとなります。

### Phase 5: Cleanup

1.  **Pull**: ローカルの `main` を最新にする。
2.  **Delete**: 不要になった `feature/xxx` ブランチを削除する。

---

## 3. Operational Rules (運用ルール)

### 🚨 絶対禁止事項 (Iron Rules)

1.  **Direct Push to Main**: AIは、いかなる場合も `main` ブランチに対して直接 `git push` してはならない。
2.  **Working on Old Branch**: マージ済みの古いブランチを使い回さない。常に最新の `main` から新しいブランチを切る。

### 🏷️ Naming Convention (命名規則)

- **Categories**:
  - `feature/`: 新機能 (例: `feature/add-stripe`)
  - `fix/`: バグ修正 (例: `fix/auth-error`)
  - `refactor/`: 整理整頓 (例: `refactor/code-structure`)
  - `docs/`: ドキュメント (例: `docs/update-readme`)

---

## 4. Repository Management (リポジトリ管理)

### リポジトリ名の変更

プロジェクトの方向性が変わった場合、以下の手順でリポジトリ名を変更可能です。

1.  **GitHub側（人間）**:
    - Repository Settings > General > Repository Name で新しい名前を入力し「Rename」。
2.  **ローカル側（AI）**:
    - `git remote set-url origin [新しいURL]` を実行して、保存先を更新。
    - ※フォルダ名の変更は任意（VSCode再起動が必要）。

---

## 5. Skills & Commands (必要なスキル)

AIはこのワークフローを遂行するために、以下のコマンド操作スキルを保持します。

- `git status`: 現在の状態確認
- `git checkout -b`: ブランチ作成と移動
- `git add .` / `git commit -m`: 保存
- `git push`: クラウドへ送信
- `git pull`: 最新情報の取得
- `git fetch --prune`: 削除されたブランチ情報の整理

このドキュメントは、プロジェクトの成長に合わせて `branch` 戦略などが変更される可能性がありますが、当面はこの「Feature Branch Workflow」を正とします。
