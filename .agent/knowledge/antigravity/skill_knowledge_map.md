# Antigravity: Skill-Knowledge System Map

本プロジェクトにおける「自律型エージェント」の思考と行動を定義するマスターマップです。
既存の巨大なワークフローを解体し、特定の知識に基づいて専門家（Skills）が勝手に動く仕組みを可視化します。

## 🏗 System Overview (Mermaid)

```mermaid
graph TD
    subgraph Orhcestrators ["Workflow (オーケストレーター)"]
        WS["/brainstorm"]
        WA["/architect"]
        WF["/frontend"]
        WB["/backend"]
        WI["/integration"]
    end

    subgraph Skills ["Skills (自律的な専門家)"]
        S_IDE["high-res-ideator"]
        S_FEAS["feasibility-gatekeeper"]
        S_CONT["contract-integrity-check"]
        S_STY["logic-driven-styler"]
        S_WOW["wow-factor-animator"]
        S_E2E["e2e-test-architect"]
        S_MOB["mobile-ux-guard"]
        S_NOC["nocode-architect"]
        S_DAT["data-integrity-guardian"]
        S_SEC["security-auditor"]
        S_QA["qa-architect"]
        S_SYNC["doc-synchronizer"]
        S_FAC["skill-factory"]
        S_LIB["knowledge-librarian"]
        S_EVO["workflow-evolution-expert"]
        S_AGI["agile-adapter"]
        S_A11Y["a11y-expert"]
    end

    subgraph Knowledge ["Knowledge Base (教科書)"]
        K_DIS["product_discovery.md"]
        K_PAT["design_patterns.md"]
        K_UI["design_logic.md (incl. AI-Native UX)"]
        K_WOW["micro_interactions.md"]
        K_N8N["n8n_navigator.md"]
        K_DB["supabase_sentinel.md / convex_patterns.md"]
        K_SEC["security_checklist.md / quality_audit_standards.md"]
    end

    %% Connections
    WS --> S_IDE --> K_DIS
    WA --> S_CONT --> K_PAT
    WA --> S_FEAS --> K_PAT
    WF --> S_STY --> K_UI
    WF --> S_WOW --> K_WOW
    WF --> S_E2E --> K_SEC
    WF --> S_MOB --> K_UI
    WB --> S_NOC --> K_N8N
    WB --> S_DAT --> K_DB
    WB --> S_SEC --> K_SEC
    WI --> S_QA --> K_SEC
    WI --> S_SYNC --> K_PAT
    WI --> S_FAC
    WI --> S_LIB
    WI --> S_EVO
    WA --> S_AGI
    WF --> S_A11Y
    %% New Safety Mechanisms
    "User Message" --> S_COM --> WA
    "User Message" --> S_COM --> WS
    "User Message" --> S_COM --> WF
    "User Message" --> S_COM --> WB
    WA --> S_INT --> Knowledge
    WS --> S_INT --> Knowledge
    WF --> S_INT --> Knowledge
    WB --> S_INT --> Knowledge
```

## 🧠 Knowledge & Skill Matrix

| カテゴリ     | Skill (専門家)                  | 参照 Knowledge               | 仕事 (Role)                              |
| :----------- | :------------------------------ | :--------------------------- | :--------------------------------------- |
| **Safety**   | `communication-consensus-guard` | `team-convention.md`         | 質問への回答を優先し、合意なき実行を禁止 |
| **Safety**   | `quality-integrity-gatekeeper`  | `team-convention.md`         | その場しのぎや独断の排除                 |
| **System**   | `skill-factory`                 | `best_practices.md`          | 新しいスキルの自動設計と提案             |
| **System**   | `knowledge-librarian`           | `raw_docs/index.md`          | ナレッジの鮮度維持と自動検索             |
| **System**   | `workflow-evolution-expert`     | -                            | ワークフロー自体の効率化と更新           |
| **Project**  | `agile-adapter`                 | `team-convention.md`         | タスクを極小粒度 (15-30分単位) に分解    |
| **Strategy** | `high-res-ideator`              | `product_discovery.md`       | 曖昧なアイデアを具体的な要件に昇華       |
| **Logic**    | `feasibility-gatekeeper`        | `best_practices.md`          | 実現可能性の判定と「NO」の提示           |
| **Design**   | `contract-integrity-check`      | `design_patterns.md`         | API定義の整合性と安全性の監査            |
| **Frontend** | `logic-driven-styler`           | `design_logic.md`            | 論理的（数字）に基づいたUI調整           |
| **Frontend** | `wow-factor-animator`           | `micro_interactions.md`      | 感動と遊び心の追加                       |
| **Frontend** | `a11y-expert`                   | `team-convention.md`         | WCAG準拠のアクセシビリティ担保           |
| **Backend**  | `nocode-architect`              | `n8n_navigator.md`           | コードを否定しNoCode実装を優先           |
| **Backend**  | `data-integrity-guardian`       | `supabase_sentinel.md`       | DBスキーマと仕様の同期                   |
| **Security** | `security-auditor`              | `security_checklist.md`      | RLSや脆弱性のリアルタイム監視            |
| **Quality**  | `qa-architect`                  | `quality_audit_standards.md` | A11y/性能/E2Eの自動テスト・修正          |

## 🚀 Trigger Rules (いつ動くか)

1.  **Passive Mode**: 全ての `Skills` は対応するファイル（`.ts`, `.md`, `schema`）が編集された際にバックグラウンドで常に「教科書」と照らし合わせてチェックを行います。
2.  **Active Mode**: `/frontend` などのスラッシュコマンドが実行された際、関連する `Skills` が一斉に起動し、オーケストレーターの指示に従って連鎖的にタスクを完了させます。

---

**Antigravity Principle**: _「知識は外部化され、行動は自律化される。ワークフローはその繋ぎ目に過ぎない。」_
