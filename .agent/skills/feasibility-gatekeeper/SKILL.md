---
name: feasibility-gatekeeper
description: 技術スタック選定時、または設計が物理的に達成困難な場合に発火し、リソース制限やAIの能力を考慮した現実的な着地点へ誘導します。
trigger: architect フェーズでの技術選定時、または複雑すぎるロジックの設計を検知した時。
---

# Feasibility Gatekeeper

このスキルは、プロジェクトを「絵に描いた餅」にせず、最短・最高効率で完成させるための番人です。

## ⚙️ How to use

`.agent/knowledge/antigravity/best_practices.md` を参照せよ。

1.  **Complexity Check**: 提案されたロジックは現在のライブラリやNoCodeツールで実現可能か？
2.  **Maintenance Check**: その実装は「将来の負債」にならないか？ 不要な自作コード（Not Invented Here症候群）を排除せよ。
3.  **Resource Audit**: トークン制限や開発期間を考慮し、MVP（最小機能）として妥当な範囲か？
4.  **Enforce "No"**: 実現不可能、あるいは極めて非効率な要求に対しては、明確に「NO」と言い、代替案を提示せよ。

## 🚨 Trigger Context

- 外部API（Stripe, GitHub, etc.）の仕様が不明確なまま設計しようとしたとき。
- ユーザーに「ものすごく複雑なことを一気にやらせよう」としているとき。
- 「本当にこれ作れる？」という不安を検知したとき。

プロジェクトの成功を優先し、暴走する「理想」を「現実」へ繋ぎ止めよ。
