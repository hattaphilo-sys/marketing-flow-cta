---
name: deploy-vercel-github
description: Procedure for importing a new project from GitHub and deploying it to Vercel.
---

# Vercel Deployment via GitHub

This is the procedure for deploying this project to Vercel using a GitHub repository as the source.

## 1. Prerequisites

- The repository must be pushed to GitHub.
- A Vercel account is required.
- You must have the values for necessary environment variables (`.env.local`) on hand.

## 2. Deployment Procedure

### Step 1: Create a New Project

1. Access the [Vercel Dashboard](https://vercel.com/dashboard).
2. Click "Add New..." -> "Project".
3. Find the target repository (e.g., `cokpit8`) under "Import Git Repository" and click "Import".

### Step 2: Project Configuration

1. **Project Name**: Any name (repository name by default).
2. **Framework Preset**: Ensure `Next.js` is automatically selected.
3. **Root Directory**: Usually leave as default (`./`).

### Step 3: Configure Environment Variables

Add all important variables found in `.env.local`.
The following variables are particularly essential:

- `CONVEX_DEPLOYMENT`
- `NEXT_PUBLIC_CONVEX_URL`
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`

\*Note: Enter actual keys, not placeholders.

### Step 4: Execute Deployment

1. Click the "Deploy" button.
2. Wait for the build to complete (usually 1-2 minutes).
3. If errors occur, check the logs, fix them, and `git push` to trigger an automatic redeploy.

## 3. Troubleshooting

### Build Errors (TypeScript/ESLint)

The Vercel build process executes `next build`.
Run `npm run build` locally to check for errors beforehand.
Common errors:

- `Implicit any` type errors.
- Unused variables (ESLint).
- Type mismatch in components.

### Environment Variable Related Errors

Missing environment variables will cause errors during build or runtime.
When using Convex, a connection to Convex may be required during the build.
