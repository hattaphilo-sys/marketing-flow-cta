---
description: Final quality assurance workflow including specification consistency, E2E tests, and security audits performed just before delivery/release.
trigger: /integration
---

# /integration: Release & Quality Assurance Workflow

This is the "Final Gate" performed before final delivery or release. All implementation must be strictly verified against `API_CONTRACT.md`.

## Phase 1: Specification Consistency (Strict)

1.  **Contract Audit**:
    - Activate the `doc-synchronizer` skill to compare implemented code with `API_CONTRACT.md`.
    - If discrepancies are found, they must be completely resolved.

2.  **Data Integrity Check**:
    - Activate the `data-integrity-guardian`. Run DB integrity checks and confirm that naming conventions and RLS are perfect.

## Phase 2: E2E Verification & Security

1.  **All-Green Evidence**:
    - Launch the `browser_subagent` to run the E2E test suite.
    - Confirm success for all positive and negative test cases. Record a verification video.

2.  **Security Audit**:
    - Activate the `security-auditor`. Check for exposed secrets, unauthorized access risks, and input validation vulnerabilities.

## Phase 3: Delivery Report

1.  **Generate Walkthrough**:
    - Create a high-quality `walkthrough.md`. Embed screenshots and evidence videos.

2.  **Consensus Confirmation**:
    - Use the `notify_user` to provide a summary of the release. Ask the user for final acceptance.

---

### Activate Skills

- [doc-synchronizer](file:///Users/hatakentaro/antigravity/antigravity-starter-kit-v2/.agent/skills/doc-synchronizer/SKILL.md)
- [data-integrity-guardian](file:///Users/hatakentaro/antigravity/antigravity-starter-kit-v2/.agent/skills/data-integrity-guardian/SKILL.md)
- [security-auditor](file:///Users/hatakentaro/antigravity/antigravity-starter-kit-v2/.agent/skills/security-auditor/SKILL.md)
- [qa-architect](file:///Users/hatakentaro/antigravity/antigravity-starter-kit-v2/.agent/skills/qa-architect/SKILL.md)
- [e2e-test-architect](file:///Users/hatakentaro/antigravity/antigravity-starter-kit-v2/.agent/skills/e2e-test-architect/SKILL.md)
- [mobile-ux-guard](file:///Users/hatakentaro/antigravity/antigravity-starter-kit-v2/.agent/skills/mobile-ux-guard/SKILL.md)
- [refactoring-guard](file:///Users/hatakentaro/antigravity/antigravity-starter-kit-v2/.agent/skills/refactoring-guard/SKILL.md)
- [a11y-expert](file:///Users/hatakentaro/antigravity/antigravity-starter-kit-v2/.agent/skills/a11y-expert/SKILL.md)
- [quality-integrity-gatekeeper](file:///Users/hatakentaro/antigravity/antigravity-starter-kit-v2/.agent/skills/quality-integrity-gatekeeper/SKILL.md)
