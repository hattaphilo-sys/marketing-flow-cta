# n8n Navigator: Workflow Best Practices

n8nを用いたバックエンドロジック構築の「正解」パターンをまとめます。

## 1. Error Handling (2026 Standard)

- **Node-Level Strategy**:
  - **Continue on Fail**: 必須でないステップ（通知、ログ記録等）に使用。
  - **Stop Workflow**: 支払処理やDB更新など、失敗が許されないクリティカルなステップに使用。
- **Error Trigger Node**:
  - 複雑なエラー処理が必要な場合は、メインワークフローとは別に「エラー専用ワークフロー」を作成し、`Error Trigger` ノードで接続する。

## 2. Scalable Design (Sub-workflows)

- **Modularity**: 肥大化したワークフローは `Execute Workflow` ノードを使ってサブプロセス化せよ。
- **Versioning**: サブワークフローの入出力を変更する場合は、既存の親ワークフローを壊さないよう、新しいバージョンを作成してデプロイすること。

## 3. Data Flow Optimization

- **Batch Processing**: 大量データを扱う場合は `Split In Batches` ノードを活用し、APIレート制限を回避せよ。
- **Memory Management**: 不要なデータは `Edit Fields` (旧 Set) ノードで早期に削除し、ワークフローを軽量に保つ。

## 4. Integration Tips

- **Latest APIs**: AWS, Stripe, Google Workspace等の公式ノードは常に最新バージョンを使用すること。
- **Webhook Security**: Webhook受信時は必ず認証（Header, Token）を行い、不正アクセスを阻止せよ。
