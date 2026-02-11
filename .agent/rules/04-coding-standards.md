---
trigger: always_on
description: Technical quality standards. Must be adhered to when writing or reviewing code.
---

# 04. Coding Standards (Quality Assurance)

## 1. ♿ Accessibility (WCAG 2.1 AA)

- **Contrast**: Text contrast ratio must be at least 4.5:1.
- **Keyboard**: Full support for mouseless operation/navigation.
- **Semantic**: Use appropriate tags (e.g., `<button>`) instead of generic `div`s.

## 2. ⚡ Performance (Core Web Vitals)

- **CLS**: Always specify `width/height` for images and videos.
- **INP**: Provide immediate feedback (e.g., Loading state) for all interactions.
- **Lazy Load**: Lazy load all content outside the First View.

## 3. 🛡️ Security & Integrity

- **RLS**: Never create Supabase tables without RLS policies.
- **Validation**: Strictly validate all inputs using Zod or equivalent.
- **Secrets**: Hardcoding API keys is prohibited. ALWAYS use `.env`.

## 4. 🧹 Code Quality

- **Linter**: Use `biome` and maintain zero warnings.
- **No Any**: Usage of TypeScript `any` type is prohibited.
- **Comments**: Write "Why" (reasoning), not "What" (behavior).
