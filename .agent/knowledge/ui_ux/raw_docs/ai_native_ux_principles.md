# AI-Native UX Principles & Logic (2026)

UI/UXの設計・実装を「感覚」から「ロジック」へ昇華させ、AI時代に適応した設計書や指示（プロンプト）に落とし込むためのマスターガイド。

## 1. デザインの「ロジック」を定義する

- **マシンリーダブルな設計**: AIへの命令セットとしてのデザインシステム。
- **デザイントークンの活用**: セマンティック（意味論的）な名称による管理。`color-primary-action`等。

## 2. AIへの指示（プロンプト）の構造化

- **コンテキストと役割**: シニア向け、ヘルスケア等、前提の明確化。
- **思考の連鎖 (Chain of Thought)**: 課題抽出 -> 解決策パターン -> 選択理由 -> ワイヤーフレーム。
- **制約条件の明示**: トークン定義に基づいた生成。

## 3. 設計書（仕様書）の「振る舞いの契約」

- **Generative UIのロジック**: 条件（海外検知など）による動的UI生成の定義。
- **AIのガードレール**: 例：「決済処理の自動完了禁止」。
- **説明可能性 (Explainability)**: なぜその提案をしたかの根拠を提示するUI。

## 4. ロジックに基づく検証

- **WCAG準拠**: 数値的なアクセシビリティチェック。
- **KPI紐付け**: 定量的指標に基づく意思決定。

## 参考文献 (Source URLs)

- https://www.nngroup.com/articles/ten-usability-heuristics/
- https://www.interaction-design.org/literature/article/the-ux-designer-s-guide-to-typography
- https://pair.withgoogle.com/guidebook/chapters/trust-and-explanations/understanding-trust-in-your-product
- https://pair.withgoogle.com/guidebook/chapters/trust-and-explanations/crafting-helpful-explanations
