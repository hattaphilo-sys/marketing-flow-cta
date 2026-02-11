# MCP (Model Context Protocol) ツールカタログ

このドキュメントは、現在接続されているすべての MCP (Model Context Protocol) サーバーの役割、機能、および具体的な利用方法を網羅した解説書です。

## 📚 1. MCP 一覧サマリー

| MCP Server              | カテゴリ       | 主な役割             | 具体的にできること (What implies)                                                      |
| :---------------------- | :------------- | :------------------- | :------------------------------------------------------------------------------------- |
| **context7**            | ナレッジ       | プロジェクト文脈検索 | Context7上のプロジェクト情報やドキュメントを、パスやキーワード指定で検索・クエリ可能。 |
| **fetch**               | ユーティリティ | Webコンテンツ取得    | シンプルなHTTP GETリクエストでURLからテキスト/HTMLを取得。                             |
| **filesystem**          | システム       | ローカルファイル操作 | 安全なディレクトリ内でのファイルの作成、編集、移動、検索、ツリー表示。                 |
| **github**              | 開発           | リポジトリ管理       | Issue/PRの作成・検索、ファイルのコミット、ブランチ操作、コード検索。                   |
| **n8n**                 | バックエンド   | ワークフロー自動化   | n8nワークフローの起動、停止、Webhookトリガー、実行状態の確認。**NoCode First**の要。   |
| **playwright**          | ブラウザ       | ブラウザ操作・E2E    | ブラウザを起動してのクリック、入力、スクショ撮影、コンソールログ取得。                 |
| **sequential-thinking** | 思考           | 思考プロセス拡張     | 複雑な問題解決時の思考ステップ分解、仮説検証、自己修正プロセスの明文化。               |
| **slack**               | 通信           | チャット連携         | Slackチャンネルへの投稿、履歴取得、スレッド返信、リアクション追加。                    |
| **sqlite_starter_kit**  | DB             | データベース参照     | SQLiteデータベース内のテーブル一覧取得および読み取り専用クエリの実行。                 |
| **stripe**              | 決済           | 商用データ参照       | Stripe上の顧客リスト、商品リスト情報の取得。                                           |
| **tavily**              | 検索           | Web検索              | Web上の最新情報検索、競合調査、技術ドキュメントの探索。                                |

---

## 📖 2. 各 MCP 詳細解説

### 1. context7

**役割**: 組織のナレッジベースやプロジェクト固有のコンテキストへのアクセスを提供します。

- **Tools**: `c7_info`, `c7_query`, `c7_search`
- **ユースケース**:
  - 「このプロジェクトのアーキテクチャ図はどこにある？」
  - 「過去の技術選定の理由をContext7から探して」
- **Prompt例**:
  > `context7` を使って、プロジェクト 'org/repo' の認証フローに関するドキュメントを要約してください。

### 2. fetch

**役割**: JavaScriptなしで単純なウェブページの内容を取得する軽量ツール。

- **Tools**: `fetch_url`
- **ユースケース**:
  - `tavily` で見つけたURLの中身を詳しく読む。
  - Web上の静的な設定ファイルやドキュメントを取得する。
- **Prompt例**:
  > 以下のURLの内容を `fetch` して、主要な変更点を抽出してください。

### 3. filesystem

**役割**: ローカル開発環境のファイルシステムを直接操作します。AIエージェントの「手」となる最重要ツールです。

- **Tools**: `read_file`, `write_file`, `edit_file`, `list_directory`, `search_files` 等
- **ユースケース**:
  - 新しい機能の実装コードを書く。
  - プロジェクト構造を把握するためにディレクトリツリーを見る。
  - 特定の文字列を含むファイルをグレップ検索する。
- **Prompt例**:
  > `src/components` 以下のファイル一覧を表示し、ボタンコンポーネントの実装を確認してください。

### 4. github

**役割**: GitHub APIを介した開発ワークフローの自動化。

- **Tools**: `create_issue`, `create_pull_request`, `search_repositories`, `get_file_contents` 等
- **ユースケース**:
  - バグ修正後に自動でプルリクエストを作成する。
  - Issueの内容を取得してタスクリストに反映する。
  - 特定のエラーメッセージに関連するコードをリポジトリ全体から検索する。
- **Prompt例**:
  > 現在の変更内容で 'fix/login-bug' というブランチを作成し、PRをオープンしてください。

### 5. n8n

**役割**: サーバーサイドロジックや外部サービス連携をNoCode/LowCodeで実現するためのインターフェース。

- **Tools**: `list_workflows`, `activate_workflow`, `trigger_webhook`
- **ユースケース**:
  - フォーム送信時のバックエンド処理としてn8n Webhookをトリガーする。
  - 定期実行されているワークフローの状態を確認する。
  - **原則**: 複雑なPython/Node.jsスクリプトを書く代わりに、まずn8nで実現できないか検討する。
- **Prompt例**:
  > 'User Signup' というワークフローをアクティブにし、テスト用のWebhookをトリガーしてください。

### 6. playwright

**役割**: ヘッドレスブラウザを使用したWebアプリケーションの操作と検証。

- **Tools**: `navigate`, `click`, `fill`, `take_screenshot`, `run_code`
- **ユースケース**:
  - 実装したWebページの表示確認（スクリーンショット）。
  - E2Eテスト（ログイン → 操作 → ログアウト）の実行。
  - 動的なWebサイトからのスクレイピング。
- **Prompt例**:
  > ローカルサーバー(http://localhost:3000)にアクセスし、トップページのスクリーンショットを撮ってください。

### 7. sequential-thinking

**役割**: 人間のような深い思考プロセス（Chain of Thought）を強制・支援するメタツール。

- **Tools**: `sequentialthinking`
- **ユースケース**:
  - 複雑なバグの原因分析。
  - アーキテクチャ設計時の多角的な検討。
  - 実装に行き詰まった際のリセットと再構築。
- **Prompt例**:
  > この問題は複雑です。`sequential-thinking` を使って、仮説の立案から検証までをステップごとに考えてください。

### 8. slack

**役割**: チームコミュニケーションの自動化。

- **Tools**: `post_message`, `get_channel_history`, `reply_to_thread`
- **ユースケース**:
  - デプロイ完了やエラー発生をSlack通知する。
  - 過去の議論の内容をチャンネル履歴から検索する。
  - ユーザーボットとして会話に参加する。
- **Prompt例**:
  > #general チャンネルの直近10件のメッセージを取得して、議論の要点をまとめてください。

### 9. sqlite_starter_kit

**役割**: SQLiteデータベースへの読み取りアクセス。

- **Tools**: `query`, `list_tables`
- **ユースケース**:
  - ローカルDB (`local_db.sqlite`) の中身を確認する。
  - テーブルスキーマを把握してORMのコードを生成する。
- **Prompt例**:
  > `users` テーブルのカラム構成を教えてください。

### 10. stripe

**役割**: Stripe決済プラットフォーム上のデータ参照。

- **Tools**: `list_customers`, `list_products`
- **ユースケース**:
  - 商品マスタデータを確認して、フロントエンドの表示価格と整合性を取る。
  - 特定のメールアドレスの顧客がStripe上に存在するか確認する。
- **Prompt例**:
  > Stripeから商品リストを取得し、現在のアクティブなプラン一覧を表示してください。

### 11. tavily

**役割**: LLM向けに最適化されたWeb検索エンジン。

- **Tools**: `search_web`
- **ユースケース**:
  - 最新のライブラリドキュメントを探す。
  - エラー解決策をStackOverflow等から見つける。
  - 競合サービスの機能を調査する。
- **Prompt例**:
  > 'Next.js 15 app router caching' に関する最新のベストプラクティスを検索してください。

---

## 🔄 3. 利用フロー図 (Architecture Idea)

複数のMCPを組み合わせることで、以下のような高度な自動化が可能です。

```mermaid
flowchart TD
    User[ユーザー指示] --> A{どのツールを使う?}

    subgraph Research [調査・計画]
        A -->|外部情報| Tavily[Tavily Search]
        A -->|内部情報| Context7[Context7]
        Tavily --> SeqThink[Sequential Thinking]
        Context7 --> SeqThink
    end

    subgraph Implementation [実装・開発]
        SeqThink -->|方針決定| FS[Filesystem]
        FS -->|コード作成| Local[Local Environment]
        Local -->|DB確認| SQLite[SQLite]
    end

    subgraph Verification [検証・品質保証]
        Local -->|サーバー起動| PW[Playwright]
        PW -->|E2Eテスト/スクショ| Report[検証レポート]
    end

    subgraph Deployment [連携・報告]
        Report -->|OK| GH[GitHub PR作成]
        GH -->|通知| Slack[Slack通知]
        FS -->|ロジック連携| N8N[n8n Workflow]
    end
```

### 代表的な連携パターン

1. **新機能実装**:
   `Tavily` (調査) → `Sequential Thinking` (設計) → `Filesystem` (実装) → `Playwright` (動作確認)
2. **バグ修正**:
   `Filesystem` (ログ確認) → `GitHub` (コード特定) → `Sequential Thinking` (原因特定) → `Filesystem` (修正) → `GitHub` (PR作成)
3. **データ連携**:
   `Stripe` (商品情報取得) → `n8n` (同期処理) → `SQLite` (整合性確認)

---

_このドキュメントは `antigravity-starter-kit-v2` のMCP構成に基づいています。_
