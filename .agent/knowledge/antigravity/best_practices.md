# AntiGravity Best Practices: Skills & Knowledge

Google AntiGravityにおける「自律的エージェント」を構築するための設計思想と実装ガイドラインです。

## 1. Skills vs Tools

- **Tools**: 「実行能力」を提供します（ファイルの読み書き、検索、コマンド実行など）。
- **Skills**: 「行動指針」を提供します（いつ、どのようにツールを使うか、どのような品質を保つべきか）。
- **設計**: エージェントを賢くするためにツールを増やすのではなく、**既存のツールをいつ使うべきかの「知恵（Skills）」**を充実させることに注力してください。

## 2. Skill Trigger Optimization

Skillの発火精度を高めるためには、`SKILL.md` の YAML frontmatter における `description` が生命線です。

- **具体性**: 「フロントエンドを助ける」ではなく「Next.jsのコンポーネント作成時や、Tailwind CSSによるスタイリングの変更が発生した際」のように、具体的なコンテキストを記述してください。
- **Trigger Key**: `when use` または `trigger` セクションを設け、エージェントが「あ、今自分の出番だ」と確信できるキーワードを含めてください。

## 3. Knowledge Base (.agent/knowledge/)

設計上の論理、外部リファレンス、過去の成功パターンをSkillから分離して管理します。

- **役割**: Skillが「先生」なら、Knowledgeは「教科書」です。
- **構造**:
  - `antigravity/`: 開発フレームワークそのものの知恵。
  - `ui_ux/`: アート性と論理性の融合ルール（Coliss/UICruxリファレンス等）。
  - `backend/`: NoCode優先（n8n）やセキュリティ（RLS）のパターン。

## 4. Successful Flow

1. **Trigger**: ユーザーの依頼や自身のコード変更によりSkillが発火。
2. **Consult**: 発火したSkillが、関連する `knowledge` ファイル（`.md` や `.csv`）を自動的に読み込む。
3. **Execute**: 得られた知識に基づき、最適なツール呼び出しを行う。
4. **Self-Correct**: 成果物を `knowledge` の基準に照らし合わせて自律的に修正。
