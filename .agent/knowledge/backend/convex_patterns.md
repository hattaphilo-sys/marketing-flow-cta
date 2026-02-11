# Convex Patterns: Reactive Backend Design

Convexにおける高速でセキュアな実装パターンです。

## 1. Security via Internal Functions

- **Internal Only**: クライアントから直接呼び出されるべきではないロジック（機密データの更新、外部API連携）は、すべて `internalQuery` または `internalMutation` として定義せよ。
- **Action Isolation**: 重い処理や外部API呼び出しを伴う `Action` は、DB更新を行う `Mutation` と厳格に分離し、トランザクションの整合性を保つ。

## 2. Schema Optimization

- **Indexes**: 頻繁にフィルタリングやソートを行うフィールドには `index` フィールドを定義。
- **Strict Validation**: すべての引数に対して `v.string()`, `v.number()` 等を用いて厳格にバリデーションし、不正なデータ投入を阻止せよ。

## 3. Reactive Performance

- **Reactive Caching**: コンベックスの自動キャッシュ機能を最大限活かすため、クライアント側での過度なステート管理は避け、直接 Query をサブスクライブせよ。
- **Relationships Helpers**: 複雑なリレーションシップのトラバースは、公式の Helper 関数を活用して読みやすく、デバッグしやすいコードを保つ。

## 4. Developer Experience

- **Type Safety**: TypeScriptの型推論をフル活用し、`any` の混入を許さない。
- **Atomic Operations**: 1つの Mutation 内での処理は必ずアトミック（全成功か全失敗）であることを意識せよ。
