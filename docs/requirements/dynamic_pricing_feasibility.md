# Dynamic Pricing Architecture

## 1. 概要

ユーザーのヒアリング内容（特に予算感）に応じて、最終提示価格やプランを動的に変動させる仕組みの設計。

## 2. 技術的実現性

**極めて高い（実装容易かつ効果的）**

### A. データフロー

1.  **Chat Interaction**: ユーザーが「予算は5万円くらい」と選択/入力。
2.  **State Update (Convex)**: `user_sessions` テーブルの `tagScores` または新規フィールド `budgetConstraint` に値を保存。
3.  **Offer Generation**:
    - チャット終了時、Backend (Convex Actions) が蓄積データに基づき最適なプランを決定。
    - Stripeの `Checkout Session` をAPI経由で動的に生成（Price IDを指定、または `price_data` で任意の金額を指定）。

### B. 実装ポイント

- **Stripe Integration**: 固定の `price_xxxx` ではなく、`unit_amount` を動的に指定する Checkout Session 作成処理が必要。
- **AI Prompting**: AIシステムプロンプトに「ユーザーの予算を聞き出し、それを構造化データとして保存せよ」という指示を追加。

## 3. 運用上の考慮点

- **価格の透明性**: 「人によって値段が違う」ことに対する不信感を防ぐため、「あなたに最適なカスタマイズプラン」という見せ方が必須。
- **下限設定**: 安すぎる予算（例: 100円）を提示された場合の足切りロジックが必要。

## 4. 結論

現在のアーキテクチャ（Convex + Stripe API）で問題なく実現可能。
Phase 4 の "AI & Kit Integration" および "Checkout" 実装時に組み込むことを推奨する。
