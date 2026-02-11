---
name: skill-factory
description: Automatically designs and proposes new Skills when new functions or issues are detected.
trigger: When a specialized task arises that cannot be handled by current Skills.
---

# Skill Factory

This skill serves as a "Factory" to extend the capabilities of the Agent (you).

## ⚙️ How to use

Execute this after understanding the existing skills in `.agent/skills/`.

1.  **Pattern Detection**: Detect patterns where similar "instructions" or "corrections" are repeated multiple times.
2.  **Skill Design**: Design a `SKILL.md` to encapsulate that pattern as a "Specialist (Skill)" (Define Trigger / Description / Role).
3.  **Evolution Proposal**: Propose to the user: "If we had such a Skill, I could solve this autonomously next time," and create it upon approval.
4.  **Refactoring existing Skills**: If the description of an existing skill is ambiguous, autonomously refine the description to improve trigger accuracy.

## 🚨 Trigger Context

- When the user gives the "same warning" multiple times.
- When performing craftsmanship-like tasks that are very complex and cannot be explained in a single procedure.
- When the project phase changes and new expertise (e.g., Video Processing, AI API Integration) is required.

Acknowledge your own limitations, externalize them as "Functions," and continue to evolve.
