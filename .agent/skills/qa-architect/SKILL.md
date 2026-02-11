---
name: qa-architect
description: Systematizes the formulation of detailed test plans and autonomous test instructions for BrowserAgent during the Planning phase before implementation and the Verification phase after implementation.
---

# QA Architect Skill

This skill is used to eliminate ambiguous test instructions and increase "instruction resolution" so that the AI (BrowserAgent) can execute E2E tests completely autonomously and strictly.

## 🎯 Trigger Conditions

Refer to this skill whenever any of the following apply:

- **Planning Phase**: When decomposing requirements into testable items before implementation.
- **Verification Phase**: When performing behavioral verification after implementation.
- **Autonomous Testing**: When requesting autonomous browser operation tests from the AI using BrowserAgent functionality.

## 📚 Reference Resources

Keep the following principles and documents in mind when creating test plans:

- **Playwright (Test Logic Reference)**: https://playwright.dev/ (As a standard for E2E testing concepts)
- **Local Testing Guide**: (Project-specific integration test docs, if any)

---

## 🛠️ Implementation Guidelines

### 1. Granular Test Definition (Atomic Test Class)

Decompose functional requirements into the smallest units of "actual user operations" (atomic test classes). Prohibit ambiguous expressions (e.g., "can do X") and describe in the format "Clicking X displays Y."

**Good Example:**

- `UserLogin_Success`: Enter correct Email and Password on the login screen, click the Login button, transition to the Dashboard screen (/dashboard), and verify that the username is displayed in the header.
- `UserLogin_InvalidPass`: Enter an incorrect Password on the login screen, click the Login button, stay on the same screen, and verify that "Incorrect password" is displayed in red text below the password input field.

**Bad Example:**

- The login function should work correctly.

### 2. Autonomous E2E Instruction Template

Instructions to BrowserAgent must be strictly performed using the following template. "Do it as you see fit" is prohibited.

```text
【BrowserAgent Mission】
Target URL: http://localhost:3000/integration/test-page
Task: Verify the Form Validation Logic

Steps to Execute:
1. Navigate to the Target URL.
2. Leave the "Name" input empty.
3. Click the "Submit" button.
4. VERIFY: Check if the error message "Name is required" appears in red (#ff0000).
5. Enter "Test User" into "Name".
6. Click "Submit".
7. VERIFY: Check if the success modal appears with text "Submission Successful".

Output Requirement:
- Create a recording of the specific flow.
- Return a summary of PASS/FAIL for each verification point.
- Capture a screenshot if any FAILURE occurs.
```

### 3. Regression Guard & Test Selection

When specifications change, do not blindly reuse existing test plans; immediately categorize them based on the following criteria:

- **DISCARD**: Tests for areas where the UI flow itself has changed.
- **UPDATE**: Tests where expected values have changed due to logic changes.
- **KEEP**: Tests for core functions unaffected by changes (it is crucial not to break these).

Always perform this "sorting" first during Planning/Verification to prevent wasteful test execution and false positive/negative detections.
