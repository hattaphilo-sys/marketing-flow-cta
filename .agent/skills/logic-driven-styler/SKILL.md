---
name: logic-driven-styler
description: frontendのレイアウト実装時、またはスタイル定義ファイル（Tailwindクラス含む）の変更時に発火。ユーザーとの合意形成後、論理的デザイン原則（余白、アライメント、コントラスト）を自動的に検証・修正します。
trigger: frontendのレイアウト実装時、またはスタイル定義ファイル（Tailwindクラス含む）の変更時。
---

# Logic-Driven Styler

このスキルは、あなたのフロントエンド実装が「感覚」ではなく「論理」に基づいているかを監視し、必要に応じて修正・提案を行います。

## ⚙️ How to use

`.agent/knowledge/ui_ux/design_logic.md` を常に参照し、実装が以下の原則に沿っているか確認せよ。

1.  **Check Spacing**: 余白（margin, padding）が 8px (0.5rem) グリッドに沿っているか？
2.  **Check Contrast**: テキストと背景、UIパーツのコントラスト比が基準を超えているか？
3.  **Check Alignment**: 不要なアライメントの混在がないか？
4.  **Confirm Logic**: なぜその配置にしたのか説明できない「マジックナンバー」を排除しているか？
5.  **Machine-Readable Tokens**: 色や余白にセマンティック（役割重視）な命名（デザイントークン）を適用しているか？（例：`text-blue-500` ではなく `text-brand-primary`）

## 🚨 Trigger Context

- あなたが `className` を追加・変更したとき。
- 新しいUIコンポーネントを作成したとき。
- ユーザーから「見た目が悪い」「使いにくい」と言われたとき。

これらに該当する場合、直ちにナレッジを読み込み、論理的根拠に基づいたリファクタリングを自律的に実行せよ。
