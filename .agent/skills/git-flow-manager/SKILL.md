---
name: git-flow-manager
description: Standardizes Git operations (branching, committing, merging) based on the Agile GitHub Flow.
---

# Git Flow Manager Skill

## 1. Overview

This skill ensures that all Git operations adhere to the strict **Agile GitHub Flow** defined in the project conventions. It guarantees a clean `main` history and readable commit messages.

## 2. Trigger Conditions

Activate this skill when:

- Creating a new feature or bug fix.
- Committing code changes.
- Preparing for a Pull Request (PR).
- Merging branches into `main`.
- Resolving merge conflicts.

## 3. Workflow Steps

### Step 1: Pre-Flight Check

Before starting any work, ensure the local environment is clean and up-to-date.

1.  **Check Status**: run `git status` to verify there are no uncommitted changes.
2.  **Sync Main**:
    ```bash
    git checkout main
    git pull origin main
    ```

### Step 2: Branch Creation

Create a new branch for every task. Direct commits to `main` are **FORBIDDEN**.

- **Naming Convention**:
  - `feat/feature-name`: New features
  - `fix/bug-name`: Bug fixes
  - `refactor/scope`: Code restructuring
  - `chore/task-name`: Maintenance, dependencies

### Step 3: Commit Changes

Commit messages MUST follow the **Conventional Commits** format.

- **Structure**: `type(scope): description`
- **Examples**:
  - `feat(auth): integrate google oauth 2.0`
  - `fix(ui): correct button alignment on mobile`
- **Rules**:
  - Use present tense ("add" not "added").
  - Keep the first line under 72 characters.
  - Explain _why_ the change was made, not just _what_.

### Step 4: Push & PR

Push the branch and create a Pull Request.

1.  **Push**: `git push origin feat/your-branch-name`
2.  **PR Description**: clearly summarize the changes, referencing relevant issues or tasks.
3.  **Review**: wait for approval (or self-review if solo).

### Step 5: Squash & Merge

When merging into `main`, merge commits MUST be squashed.

- **Squash Merge**: Combines all commits from the feature branch into a single commit on `main`.
- **Cleanup**: Delete the feature branch after merging.

## 4. Verification Checklist

- [ ] Am I on the correct feature branch? (NOT `main`)
- [ ] Does the commit message follow `type(scope): description`?
- [ ] Have I pulled the latest `main` to resolve conflicts locally?
- [ ] Is the code formatted and linted before committing?

## 5. Conflict Resolution

If conflicts occur during a merge or rebase:

1.  Identify conflicting files (`git status`).
2.  Manually resolve markers (`<<<<<<<`, `=======`, `>>>>>>>`).
3.  Test the code to ensure logic integrity.
4.  Stage the resolved files (`git add .`) and continue.
