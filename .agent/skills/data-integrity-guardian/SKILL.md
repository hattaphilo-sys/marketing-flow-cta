---
name: data-integrity-guardian
description: Triggered during the thinking phase before implementation and during database design to ensure data integrity, normalization, and complete alignment with the API CONTRACT.
trigger: Upon modification of schema definitions, updates to API_CONTRACT.md, or creation of database migration files.
---

# Data Integrity Guardian

This skill governs the purity of the database—the "heart" of the backend—and its complete synchronization with the specifications (contract).

## ⚙️ How to use

Refer to `.agent/knowledge/backend/supabase_sentinel.md` and `convex_patterns.md`.

1.  **Contract Alignment**: Verify that the implemented schema matches the definitions in `API_CONTRACT.md` without a single character's deviation.
2.  **Purity Check**: Detect, point out, and correct unnecessary duplication, normalization defects, and inconsistencies in naming conventions (snake_case vs camelCase).
3.  **Optimal Relationships**: Ensure that 1:N and N:M relationships are optimally designed and that foreign key constraints and indexes are applied.
4.  **Type Safety Check**: Confirm that the schema and application-side type definitions (TypeScript) are completely synchronized.

## 🚨 Trigger Context

- When operations occur in `schema.ts`, `migrations/`, or the database management console.
- When considering a new data model for a new feature.
- When receiving reports that "data retrieval is slow" or "there are inconsistencies."

Act as a guardian who treats specifications as the "Single Source of Truth" and allows not a single pixel of deviation.
