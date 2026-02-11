---
name: doc-synchronizer
description: Performs code analysis after implementation to resolve discrepancies and synchronize with design documents (API_CONTRACT.md). Triggered upon task completion or before delivery.
---

# 📝 Documentation Synchronizer

This skill is a procedure for analyzing the current source code (Single Source of Truth) and updating design documents to reflect reality.
Before reporting completion or delivery, **always** execute this skill to resolve synchronization gaps between code and documentation.

## Steps

1.  **Analyze Code**:
    - Read the current code in `src/` (Frontend) and `convex/` or `supabase/` (Backend) to understand the latest implementation status (type definitions, API endpoints, validation rules).

2.  **Update Contract**:
    - Compare the implemented API type definitions/behavior with `docs/architecture/API_CONTRACT.md`.
    - If there is a discrepancy, **treat the code implementation as the Truth** and update the documentation accordingly.
    - If the code side is clearly wrong (not meeting original requirements), do not fix the document; instead, create a Task for code correction.

3.  **Update Handoffs**:
    - If files in `docs/handoff/` are outdated, update them based on the latest specifications.

4.  **Auto-Commit (Optional)**:
    - If it only involves documentation updates, you may perform commits automatically (following user approval policy).
