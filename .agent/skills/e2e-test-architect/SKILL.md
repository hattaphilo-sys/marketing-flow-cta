---
name: e2e-test-architect
description: Triggered during the planning phase before implementation and the verification phase after implementation to formulate detailed E2E test plans and autonomously generate test code.
trigger: Thinking phase before/after creating frontend components, or during the execution of the /frontend workflow.
---

# E2E Test Architect

This skill mechanically guarantees that functionalities work as specified and that no regressions occur.

## ⚙️ How to use

Read `API_CONTRACT.md` and `docs/product-requirements.md`, and execute the following steps:

1.  **Scenario Discovery**: Exhaustively identify not only success cases but also failure cases (validation errors, communication failures, empty data).
2.  **Test Implementation**: Autonomously generate test code to verify by actually operating the browser using Playwright, Vitest, etc.
3.  **Validation**:
    - "Is the delete button displayed?"
    - "Was the toast displayed?"
    - "Does an appropriate error message appear during anomalies?"
      Include such granular behaviors in assertions.
4.  **Autonomous Fix**: If a test fails, immediately verify the behavior using BrowserAgent or similar tools and self-correct the source code.

## 🚨 Trigger Context

- Before you start implementing a new page or major functionality.
- Immediately before reporting "Done" after implementation.
- When the user points out a "bug."

Do not trust an engineer's "it works"; pursue a machine-verified "All Green."
