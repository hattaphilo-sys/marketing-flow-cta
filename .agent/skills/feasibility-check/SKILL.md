---
name: feasibility-check
description: Triggered when proposing new features or deciding "what to develop" to evaluate technical feasibility and development difficulty.
---

# ⚖️ Feasibility Check Skill

## Purpose

This skill is used before entering implementation to verify "is it technically possible in the first place?" and "is it worth the cost?".
It increases the resolution of "what to build" and prevents starting implementation in an uncertain state.

## Evaluation Checkpoints

### 1. Technical Feasibility

- **External Dependencies**: Do the required external APIs or libraries exist? Are limitations (Rate Limit, Cost) within acceptable ranges?
- **Performance**: Will the proposed functionality negatively impact performance (response speed, memory usage)?
- **Complexity**: Is the man-hours required for implementation reasonable? Does it break existing architecture?

### 2. Implementation Strategy

- **Data Model**: Can the required data structures be defined? Can they be consistent with existing schemas?
- **Security**: Will it create new security risks (information leakage, unauthorized access)?
- **Alternative**: Are there easier alternatives (utilizing NoCode tools, repurposing existing functions)?

## Output

After verification, issue one of the following conclusions:

1.  **Go**: Implementable. Present a specific design policy.
2.  **Go with Caveats**: Possible with conditions. Present risks and countermeasures.
3.  **No Go**: Should not be executed. Present reasons and alternatives.
