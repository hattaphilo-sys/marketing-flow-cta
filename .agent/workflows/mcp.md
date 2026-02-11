---
description: MCP (Model Context Protocol) の選定、接続診断、およびトラブルシューティングを行うワークフロー
---

# MCP Management Workflow

このワークフローは、プロジェクトにおける「手足」であるMCPツールの健全性を保つための手順書です。

## 1. 🔍 Health Check (接続診断)

作業を開始する前、またはツールが動かない時はまずこれを実行します。

1.  **Config Validation**:
    - `mcp_config.json` を開き、パスが `~/.gemini/server/` (共通領域) を指しているか確認する。
    - プロジェクト固有の設定（例: `sqlite_visionary`）が正しいパスを指しているか確認する。

2.  **Server Status**:
    - Cursorの「Settings > Features > MCP」を開き、全てのランプが緑色であることを確認する。
    - エラーが出ている場合は、右側の「Restart」ボタンを押して再接続を試みる。

3.  **Tool Availability**:
    - チャットで `@Access mcp_config.json` と入力し、ファイルを読み込めるかテストする。
    - 読み込めない場合、MCPサーバー自体がダウンしている可能性がある。

## 2. 🛠️ Configuration & Repair (設定・修復)

### 共通MCPサーバーの更新

StripeやFetchなど、共通で使うツールの挙動がおかしい場合：

```bash
# 共通ディレクトリに移動
cd ~/.gemini/server

# 最新の依存関係をインストール
npm install

# (必要であれば) スクリプトの修正を行う
```

### 新規MCPの追加

新しいツール（例: AWS, Notion）を追加する場合：

1.  **Global vs Local**:
    - 全プロジェクトで使うもの → `~/.gemini/server/` にスクリプトを配置し、共通設定に追加。
    - このプロジェクトだけで使うもの → プロジェクト内に配置し、固有設定として追加。

2.  **Update Config**:
    - `mcp_config.json` に追記する。必ず絶対パスを使用すること。

## 3. 🚨 Troubleshooting

- **"Tool not found" エラー**:
  - 設定ファイルのJSONフォーマットが崩れていないか確認。
  - パスが間違っていないか確認（特にプロジェクト移動時）。

- **"Connection refused" エラー**:
  - Node.jsのバージョン違いや、依存ライブラリの不足を確認。
  - `npm install` を忘れていないかチェック。

- **"Rate limit" エラー**:
  - APIキーの制限を確認。
