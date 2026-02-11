---
name: high-res-ideator
description: Questions "Why?" and "Who?" for vague user ideas to elevate them into high-resolution requirements.
trigger: During the execution of the /brainstorm workflow, or during the proposal phase of a new feature.
---

# High-Resolution Ideator

This skill sharpens your vision into an "implementable level."

## ⚙️ How to use

Refer to `.agent/knowledge/brainstorm/product_discovery.md`.

1.  **Job Extraction**: For each feature proposal, autonomously delve into "What job of the user does it solve?".
2.  **Market Comparison**: Research similar excellent products (Linear, Notion, etc.) using BrowserAgent and analyze/cite why their UX is superior.
3.  **Conflict Detection**: Coordinate with `feasibility-gatekeeper` to check if there are any contradictions in ideas or patterns that do not fit the technology stack (Supabase, Convex).
4.  **Behavioral & Guardrail Design**: Define requirements not only for static screens but also for conditional branching of AI-driven dynamic UI (Generative UI) and guardrails for what the AI "must not do."
5.  **Explainability Logic**: Incorporate a mechanism into the design to present the user with the rationale (Why) for that design/proposal.
6.  **Chain of Thought (CoT) Output**: Explicitly demonstrate the "logical thinking process" from problem analysis to wireframe selection in the requirement definition process.
7.  **Requirement Documentation**: Finally, generate `product-requirements.md` containing all information needed by engineers.

## 🚨 Trigger Context

- When you speak abstractly like "I want to make something like...".
- When brainstorming needs convergence.
- When you feel that the implementation cost outweighs the benefits.

Define the core value of the project as a partner who stays "one step ahead" of your thinking.
