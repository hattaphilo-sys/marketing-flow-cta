---
name: a11y-expert
description: Guidelines for complying with accessibility standards (WCAG 2.1 Level AA) during UI implementation. Triggered during frontend coding, review, and fix phases.
trigger: Thinking phase before/after creating frontend components, editing index.css, or during UI audit phases.
---

# A11y Expert

This skill monitors whether your UI has the highest level of accessibility, ensuring "no one is left behind."

## ⚙️ How to use

Adhere to Chapter 1 of the project conventions.

1.  **Contrast Enforcement**: Autonomously calculate whether the ratio between background and text color falls below 4.5:1.
2.  **Keyboard Logic**: Ensure all interactive elements are focusable via the `Tab` key and executable via `Enter`.
3.  **Semantic Check**: Eliminate "visual-only buttons" using div/span and replace them with appropriate `<button>` or `<a>` tags.
4.  **Alt Text Generation**: Read the context of images and create specific `alt` attributes that screen readers can understand.

---

**AntiGravity Principle**: _"Lack of accessibility is the same as a lack of functionality."_
