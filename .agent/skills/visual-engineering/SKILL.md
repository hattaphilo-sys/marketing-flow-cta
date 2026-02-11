---
name: visual-engineering
description: 高度なUIライブラリやアニメーション機能の実装時に、品質・パフォーマンス・美しさを保証するためのガイドライン。
---

# Visual Engineering Skill

このスキルは、複数のUIライブラリや高度なアニメーション技術を組み合わせる際の実装カオスを防ぎ、最高のパフォーマンスと美的品質を保証するために使用します。

## 🎯 Trigger Conditions

以下のいずれかに該当する場合、必ずこのスキルを参照してください。

- **UIライブラリの導入・使用**: Shadcn UI, Aceternity UI, Magic UI, Build UI, Cult UI, Smooth UI, Vaul, fancycomponents 等を使用する時。
- **アニメーションの実装**: GSAP, Rive, Spline, Lottie, Framer Motion, Lenis 等を使用する時。
- **高度なビジュアル表現**: "Wow" Factorのあるデザイン、マイクロインタラクション、3D表現の実装時。

## 📚 Reference Resources

**実装前に必ず以下の公式ドキュメント（URL）を参照し、最新の構文とベストプラクティスを確認してください。自己知識のみに頼ることは禁止です。**

### UI Libraries

- [Shadcn UI](https://ui.shadcn.com/)
- [Aceternity UI](https://ui.aceternity.com/)
- [Magic UI](https://magicui.design/)
- [Build UI](https://buildui.com/)
- [Cult UI](https://cult-ui.com/)
- [Vaul](https://vaul.emilkowal.ski/)
- [Smooth UI](https://smooth-ui.com/)
- [Fancy Components](https://github.com/fancyapps/ui) (Verify exact library if uncertain)

### Animation & 3D

- [GSAP](https://gsap.com/) (Cheatsheet: https://gsap.com/cheatsheet/)
- [Rive](https://rive.app/) (React Runtime: https://help.rive.app/runtimes/overview/react)
- [Spline](https://spline.design/)
- [LottieFiles](https://lottiefiles.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lenis](https://lenis.darkroom.engineering/)
- [React Spring](https://www.react-spring.dev/) (Physics-based animations) -> See `.agent/knowledge/ui_libraries/react_spring.md`
- [React Three Fiber](https://r3f.docs.pmnd.rs/) (3D for React) -> See `.agent/knowledge/ui_libraries/react_three_fiber.md`
- [Remotion](https://www.remotion.dev/) (Video Generation) -> See `.agent/knowledge/ui_libraries/remotion.md`

---

## �️ Implementation Guidelines

### 1. Re-render抑制 & Performance Guard

アニメーションライブラリとReactの相性問題（過剰な再レンダリング）を徹底的に防ぎます。

- **Cleanup**: `useEffect` や `useLayoutEffect` 内で GSAP/Rive インスタンスを生成する場合、必ずクリーンアップ関数（`ctx.revert()` 等）を実装すること。
- **useRef**: アニメーション対象のDOM要素取得には必ず `useRef` を使用し、直接的なDOM操作は避けること。
- **Will-change**: アニメーションする要素にはCSSで `will-change` を適用し、GPUレイヤーへの昇格を促すが、適用はアニメーションするプロパティに限定すること（メモリ消費対策）。

### 2. Bundle Size Optimization

UIライブラリの多用によるバンドル肥大化を防ぎます。

- **Tree Shaking**: ライブラリ全体をインポートせず、必要なコンポーネントのみを名前付きインポート（Named Import）すること。
- **Dynamic Import**: Spline, Rive などの重量級アセットやプレーヤーコンポーネントは、`next/dynamic` や `React.lazy` を使用して遅延読み込み（Lazy Load）すること。
- **Loading State**: 遅延読み込み中は、スケルトンスクリーンや軽量なプレースホルダーを表示し、UXを損なわないこと。

### 3. Visual & Aesthetic Standards

「ただ動く」だけでなく「美しく」あること。

- **Easing**: linearな動きは避け、自然なイージング（例: `power2.out`, `expo.out` 等）を使用すること。
- **Consistency**: サイト全体でアニメーションの速度とタイミングの一貫性を保つこと。
- **Contrast**: UIコンポーネントを組み合わせる際、Shadcn UI等のベーススタイルと、Aceternity UI等の派手なエフェクトが視覚的に喧嘩しないよう、色調整やスペーシングを調整すること。

### 4. Code Structure for "Chaos Prevention"

- **Component Packaging**: 複雑なアニメーションロジックを含むコンポーネントは、単一ファイルに詰め込まず、ロジック（Hooks）とビューを分離することを検討すること。
- **Utility First**: アニメーション制御用のクラスや定数は、ハードコードせず設定ファイル等で管理すること。
