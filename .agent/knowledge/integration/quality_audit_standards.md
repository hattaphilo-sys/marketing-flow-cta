# Quality Audit Standards: The Definition of Done

納品前にクリアすべき、Antigravityプロジェクトの最高品質基準です。

## 1. Accessibility (WCAG 2.1 Level AA)

- **Contrast**: テキストと背景のコントラスト比 4.5:1 以上。
- **Keyboard**: 全ての操作が Tab/Enter/Space で完結。
- **Semantics**: 正しい HTML タグの使用 (button vs div)。

## 2. Performance (Core Web Vitals)

- **LCP (Largest Contentful Paint)**: 2.5秒以内。
- **CLS (Cumulative Layout Shift)**: 0.1未満（要素のガタつきゼロ）。
- **INP (Interaction to Next Paint)**: クリック後のフィードバックが即座（200ms以内）に行われる。

## 3. Security & Privacy

- **RLS Audit**: 全てのDB操作が RLS で保護されているか。
- **Secret Check**: ソースコード、ログ、コミット履歴に機密情報が含まれていないか。
- **Input Validation**: 全てのAPIリクエストがサーバーサイドでバリデーションされているか。

## 4. Visual Integrity (Wow Factor)

- **Polish**: アニメーションが滑らかか？ スマホで触った際の体験が最高か？
- **Responsive**: 375pxから1440pxまで崩れがないか目視確認。
