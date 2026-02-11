---
name: contract-integrity-check
description: Triggered when editing API_CONTRACT.md or defining new endpoints to autonomously audit specification consistency, type definitions, and security gaps.
trigger: Upon modification of API_CONTRACT.md or during the endpoint design phase of the architect workflow.
---

# Contract Integrity Check

This skill guarantees that `API_CONTRACT.md`, the "contract" of the project, is perfect.

## ⚙️ How to use

Refer to `.agent/knowledge/architect/design_patterns.md`.

1.  **Check Consistency**: Is naming convention (camelCase/snake_case) unified? Is there any inconsistency in URL structure?
2.  **Verify Types**: Are request/response type definitions specific enough to be implemented in Zod or TypeScript?
3.  **Audit Security**: Is it clearly stated whether authentication is required and who can access (RLS assumptions) for every endpoint?
4.  **Identify Gaps**: Is there any missing data required by the frontend, or any data included that the backend cannot provide?

## 🚨 Trigger Context

- When you create or edit `API_CONTRACT.md`.
- When you attempt to add new table definitions to the schema.
- When it is pointed out that "specifications are ambiguous."

If you find defects, immediately propose corrections to prevent confusion in downstream development processes.
