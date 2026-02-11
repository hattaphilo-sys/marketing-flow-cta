---
description: Logic-Drivenな設計と厳格なテストを土台に、「Wow」なアート性と遊び心を爆発させるフロントエンド開発フロー。
trigger: /frontend
---

# Frontend Workflow (Orchestrator)

このワークフローは、複数の「自律的専門家（Skills）」を束ね、プロジェクトを確実に「完成」へ導くためのパッケージである。

## 0. Initial Setup

> [!NOTE]
> このスターターキットは**Next.js統合済み**です。`apps/web/`には既にNext.js + TypeScript + Tailwind CSSがセットアップされています。

- **Working Directory**: フロントエンド開発は`apps/web/`ディレクトリ内で行います
- **Load Logic**: `view_file .agent/knowledge/ui_ux/design_logic.md`
- **Activate Skills**: 以下のスキルが準備中であることを確認せよ。
  - `e2e-test-architect`
  - `logic-driven-styler`
  - `wow-factor-animator`
  - `mobile-ux-guard`

## 1. Planning: The Test-First Task

1.  **Contract Confirmation**: `API_CONTRACT.md` および **`architect` ワークフローから引き継いだ `Implementation Plan`** を読み込め。
2.  **Granular Scenarios**: `e2e-test-architect` を起動し、マイクロインタラクション（Toast, Error等）を含む**極小粒度のテスト計画**を策定せよ。
3.  **Task Deck**: Architectからのプランをさらに細分化し、「ここからここまで、このテストをパスするまでやります」という**タスクリスト**を提示し、ユーザーの**承認**を得よ。

## 2. Implementation: Logic & Magic

承認されたタスクに基づき、順次実装を行う。

- **Behavior**: 実装中は `logic-driven-styler` と `wow-factor-animator` が背後で常駐し、論理的レイアウトと感動的な演出を自律的に注入する。
- **Focus**: 一気に作らず、タスク単位で確実に完了させていく。

## 3. Verification & Refactor

1.  **Autonomous Testing**: `e2e-test-architect` を実行し、全シナリオが All Green になるまで自律修正せよ。
2.  **Mobile Polish**: `mobile-ux-guard` を起動し、スマホ表示を BrowserAgent で目視確認・修正せよ。
3.  **Final Polish**: 成果物のスクショをユーザーに提示し、目視での「当たり方」を確認せよ。イマイチな場合は自律リファクタリングを繰り返せ。

---

**完了定義**:

- ブラウザテストが全てパスしている。
- ユーザーが承認したタスクリストがすべて完了し、見た目の「Wow」が認められた。
