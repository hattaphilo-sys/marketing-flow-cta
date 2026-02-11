# Git Conventions & Workflow

This document defines the standard Git operations for the Antigravity project.
We adopt a simplified **"Agile GitHub Flow"** to maintain a clean history and high velocity in a solo/small-team environment.

## 1. Branch Strategy

### The Golden Rule

- **`main` is SACRED.**
  - It must always be deployable.
  - Direct commits to `main` are strictly **PROHIBITED**.
  - All changes must come via Pull Requests (PRs) from feature branches.

### Branch Types

Create branches from `main` using the following naming conventions:

- **Feature**: `feat/<scope-or-feature-name>`
  - e.g., `feat/auth-login`, `feat/new-dashboard`
  - For new features or significant changes.
- **Bug Fix**: `fix/<bug-name>`
  - e.g., `fix/login-error`, `fix/header-alignment`
  - For bug fixes.
- **Refactoring**: `refactor/<scope>`
  - e.g., `refactor/api-client`, `refactor/components`
  - For code improvements without behavior changes.
- **Chore**: `chore/<task-name>`
  - e.g., `chore/update-deps`, `chore/setup-ci`
  - For maintenance tasks, build configs, documentation updates.

> **Note**: Avoid using `develop` or `staging` branches to keep the workflow simple.

## 2. Commit Convention

We follow **Conventional Commits** to ensure readable history and enable automated changelog generation.

### Format

```text
type(scope): description
```

### Types

- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that do not affect the meaning of the code (white-space, formatting, etc)
- `refactor`: A code change that neither fixes a bug nor adds a feature
- `perf`: A code change that improves performance
- `test`: Adding missing tests or correcting existing tests
- `chore`: Changes to the build process or auxiliary tools and libraries

### Example

- `feat(auth): implement google oauth login`
- `fix(ui): resolve button alignment on mobile`

## 3. Merge Strategy

### Squash & Merge (Recommended)

- **Problem**: Feature branches often contain messy WIP (Work In Progress) commits (e.g., "fix typo", "try this").
- **Solution**: Use **Squash Merge** when merging into `main`.
- **Result**: All commits in the PR are compressed into a single, clean commit in `main`. The history of `main` will show one commit per feature.

## 4. Operational Workflow

1.  **Start Task**:
    - `git checkout main`
    - `git pull origin main`
    - `git checkout -b feat/your-feature-name`
2.  **Dev Cycle**:
    - Code...
    - `git add .`
    - `git commit -m "feat(scope): add progress"`
3.  **Completion**:
    - `git push origin feat/your-feature-name`
    - Create a Pull Request (PR) on GitHub.
    - Review the changes.
    - **Squash Merge** the PR into `main`.
    - Delete the feature branch locally and remotely.
