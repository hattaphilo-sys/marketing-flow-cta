---
description: Ideation and selection. Determine "What to build" and "Why build it."
trigger: /brainstorm
---

# /brainstorm: Ideation & Selection Workflow

This workflow is used when a new project starts or when considering addition of major features. Use the `high-res-ideator` and `feasibility-gatekeeper` skills to maximize creativity while ensuring feasibility.

## Phase 1: Problem Definition & Job Extraction

1.  **Understand the User's Vision**:
    - Ask "Why do you want to build this?" and "Who will use it?".
    - If the user's idea is abstract, activate the `high-res-ideator` skill to delve into the "Job to be Done."

2.  **Market Research & UX Reference**:
    - Use the `browser_subagent` to research the UX of similar leading products.
    - Propose "Wow Factors" that differentiate the product.

## Phase 2: Feasibility & Tech Alignment

1.  **Sanity Check**:
    - Use the `feasibility-check` skill to verify if it can be achieved with the current technology stack (Supabase, Convex, n8n).
    - If there are physical constraints, use the `feasibility-gatekeeper` to suggest realistic landing points (compromises/alternatives).

2.  **Data Modeling (Core)**:
    - Briefly outline the core data models. Coordinate with the `data-integrity-guardian`.

## Phase 3: Goal Set & Handoff

1.  **Draft Product Requirements**:
    - Create a `product-requirements.md` (if it doesn't already exist) to document the core value, target users, and must-have features.

2.  **Next Step Selection**:
    - Propose moving to the `/architect` workflow for technical design.

---

### Activate Skills

- [high-res-ideator](file:///Users/hatakentaro/antigravity/antigravity-starter-kit-v2/.agent/skills/high-res-ideator/SKILL.md)
- [feasibility-check](file:///Users/hatakentaro/antigravity/antigravity-starter-kit-v2/.agent/skills/feasibility-check/SKILL.md)
- [feasibility-gatekeeper](file:///Users/hatakentaro/antigravity/antigravity-starter-kit-v2/.agent/skills/feasibility-gatekeeper/SKILL.md)
- [wow-factor-animator](file:///Users/hatakentaro/antigravity/antigravity-starter-kit-v2/.agent/skills/wow-factor-animator/SKILL.md)

```

```
