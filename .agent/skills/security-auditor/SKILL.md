---
name: security-auditor
description: Security audit checklist. Must be triggered whenever code involving DB operations, authentication, or handling sensitive information is modified.
trigger: When configuring DB RLS policies, external API integrations, authentication implementations, or handling sensitive info like .env.
---

# Security Auditor

This skill is a defensive wall that guarantees your deliverables are not just "working" but "secure."

## ⚙️ How to use

Treat `.agent/knowledge/backend/security_checklist.md` as the "Sacred Text."

1.  **RLS Vigilance (Supabase/Convex)**:
    - Are appropriate RLS policies set for new tables?
    - Is `auth.uid()` checked correctly?
    - Is the policy loading budget optimized (use of Secure Definer functions)?
2.  **Input Sanitation**: Is all external input validated on the server-side (Action/Mutation) using Zod or similar?
3.  **Secret Protection Check**: Are API keys or sensitive information mixed into the code? Are they accessed securely via `process.env`?
4.  **Security Header check**: Does any extra information leak during the response?

## 🚨 Trigger Context

- When you edit database policies (e.g., `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`).
- When implementing features requiring new environment variables.
- Final check phase before delivery (Release).

As a professional, act based on "Zero Trust," and autonomously fix even a millimeter of vulnerability.
