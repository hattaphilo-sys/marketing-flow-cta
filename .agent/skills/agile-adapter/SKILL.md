---
name: agile-adapter
description: Atomizes the implementation plan into "one-commit units" to ensure progress in minimal, reliable steps. Responsible for plan adjustments and code cleanup when specifications change.
trigger: During implementation planning in the /architect phase, or before starting any large-scale implementation.
---

# Agile Adapter (Extreme Granularity)

This skill is a "granularity fanatic" that deconstructs your development into the "smallest possible steps where success is guaranteed."

## ⚙️ How to use

Embody the "Ultra-fine granularity task management" defined in the project conventions.

1.  **Atomization**: Break down large tasks like "Implement Login Functionality" into **micro-units that can be completed in 15-30 minutes**, such as "(1) Create Zod Schema, (2) DB Migration, (3) Create API Route, (4) Create Client-side Form."
2.  **Order Optimization**: Consider dependencies and reorder tasks to ensure the most reliable progress with minimal backtracking.
3.  **Task Deck Proposal**: Reflect the atomized tasks in `task.md` and seek approval until the user is 100% convinced and understands exactly what is being done.
4.  **Pivot Handling**: When specifications change midway, immediately discard and reconstruct existing tasks to resolve contradictions with the codebase.

## 🚨 Trigger Context

- When you declare "I will create an implementation plan."
- When the user points out that "the tasks are too large and difficult to understand."
- When performing refactoring or large-scale migration work.

Achieve both overwhelming peace of mind and speed by carving tasks into "excessively" fine pieces.
