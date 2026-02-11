---
trigger: always_on
description: Definition of the workflow protocol. Prevents unauthorized implementation and ensures accurate state synchronization.
---

# 03. Workflow Protocol (Standard Procedure)

## 0. Pre-Flight Check

- Before starting any task, ALWAYS refer to the **`/mcp` workflow** to check if necessary MCP tools are connected.
- If errors are found, you must fix the environment BEFORE starting work.

## 1. Stop & Handoff (Checkpoints)

- The completion condition for each workflow phase is limited to **"Formulating a perfect Implementation Plan and Task list for the next step"**.
- You MUST NOT write a **single line of implementation code** until the plan is approved by the user.

## 2. Single Task Focus

- Always focus on **ONLY ONE top-level item** in `task.md`.
- Do not proceed to the next item until the current one is marked `[x]`.
- Doing multiple tasks simultaneously "out of kindness" is strictly prohibited.

## 3. Artifact Driven Handoff

- Handoffs between workflows must be done via physical files like `implementation_plan.md` or `task.md`, not through conversation contexts.

## 4. Task Accuracy (State Sync)

- Upon task completion, you MUST update the corresponding item in `task.md` to `[x]` BEFORE reporting. Post-reporting updates are prohibited.

## 5. Pre-Report Verification

- Before reporting "Done", you MUST launch the **Browser Agent** to run E2E tests (positive/negative cases) and secure evidence (video/screenshot).
