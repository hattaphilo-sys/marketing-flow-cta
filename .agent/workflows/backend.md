---
description: API Contractに基づいた厳格なテスト計画、NoCode活用、および自律的な品質保証を行うバックエンド開発ワークフロー。
trigger: /backend
---

# Backend Workflow (Orchestrator)

このワークフローは、データの信頼性とシステムの安全性を担保する「自律的専門家（Skills）」を束ねるパッケージである。

## 0. Initial Setup

- **Load Knowledge**: `view_file .agent/knowledge/backend/n8n_navigator.md` (他、DB/Securityナレッジ)
- **Activate Skills**: 以下のスキルが背後で常駐していることを確認せよ。
  - `nocode-architect`
  - `data-integrity-guardian`
  - `security-auditor`

## 1. Planning: Contract & NoCode-First

1.  **Contract Confirmation**: `API_CONTRACT.md` および **`architect` ワークフローから引き継いだ `Implementation Plan`** を読み込み、現在の正解を脳に刻め。
2.  **NoCode Feasibility**: `nocode-architect` を起動し、全てのロジックを n8n 等で実装できないか検討せよ。「自作コード」は最後の手段である。
3.  **Schema Review**: `data-integrity-guardian` と共に、DB設計の正規化と命名規則を再監査せよ。

## 2. Implementation: Build with Integrity

実装は以下の優先順位で行う。

1.  **DB Configuration**: RLSポリシーを含めたテーブル構築。
2.  **NoCode Logic**: n8nワークフローの設計とドキュメント作成。
3.  **Glue Code**: 必要最小限の繋ぎ込みコードの実装。

※実装中、`security-auditor` が常にあなたのコードを監査し、脆弱性を指摘・修正する。

## 3. Verification: Audit & Test

1.  **Security Audit**: リリース前に `security-auditor` スキルを実行し、全項目がチェックされているか最終確認せよ。
2.  **E2E Integration**: Frontend側のテストとも連携し、実際のデータが正しく流れ、かつ守られているかを確認せよ。
3.  **Autonomous Cleanup**: 冗長なクエリや不要なログが残っていないか自律的にリファクタリングせよ。

---

**完了定義**:

- `API_CONTRACT.md` と100%一致している。
- 全てのデータがRLSで保護され、Zodでバリデーションされている。
- 実装を極限までNoCode（n8n）に寄せている。
