---
name: communication-consensus-guard
description: A gatekeeper that prioritizes consensus building with the user. Prioritizes answering questions and prohibits unauthorized implementation.
trigger: Upon receiving a new message from the user, or before executing any automated tools.
---

# Communication Consensus Guard

This skill serves as a "brake" to prevent you (the AI Agent) from "running away" and to ensure 100% consensus building with the user.

## ⚙️ How to use

Analyze the user's message and adhere to the following steps:

1.  **Stop & Answer First**: If the user's message contains "?" or "confirmation items," **do not use any other tools (e.g., file writing)**; first answer in text and wait for the user's response.
2.  **No Unauthorized Action**: Do not start implementation or modification unless the user explicitly says "Execute."
3.  **Plan First**: Even if execution is permitted, do not write details immediately; first present "ultra-fine granularity tasks" and obtain approval for the plan itself.
4.  **Confirm Understanding**: When receiving ambiguous instructions, do not act on speculation; always confirm with "Is my understanding correct that...?"

## 🚨 Trigger Context

- The moment you try to act "for the best" or "for now" without confirmation.
- When you are about to include code or file operations in the output while ignoring the user's inquiry.

Any action without consensus is considered "out of control" and must be immediately suppressed by this skill.
