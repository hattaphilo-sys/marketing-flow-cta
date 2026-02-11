---
name: knowledge-librarian
description: ナレッジ（raw_docs等）の鮮度を保ち、不足している知識を自動リサーチして追加。
trigger: 不明なライブラリや技術スタックに遭遇した際、または /integration ワークフローの知識同期フェーズ。
---

# Knowledge Librarian

このスキルは、プロジェクトの「知の源泉」を最新かつ清潔に保つ司書です。

## ⚙️ How to use

`.agent/knowledge/` 配下の全ファイルを管理対象とせよ。

1.  **Freshness Check**: 外部APIやライブラリのバージョンが上がっていないか、定期的に `tavily_search_web` でリサーチし、`raw_docs/index.md` を更新せよ。
2.  **Gap Analysis**: 自分が「知らない」こと（特定のAPIオプション、設定値など）に遭遇した際、即座に検索を行い、得られた知見を `knowledge/` の適切な.mdファイルへ追記せよ。
3.  **Organization**: 肥大化したナレッジファイルを整理し、エージェントが読みやすいように要約（Distillation）せよ。
4.  **Raw Ingestion**: ユーザーが追加したURLから情報を抽出し、`raw_docs/` 配下のコンテキストファイルを充実させよ。

## 🚨 Trigger Context

- 検索結果に「2026年最新」などの情報が出てきたとき。
- あなたが「ドキュメントが見当たらない」と感じたとき。
- 特定のナレッジファイルが800行を超え、読みにくくなったとき。

「知らない」をそのままにせず、知のインフラを常に拡張し続けよ。
