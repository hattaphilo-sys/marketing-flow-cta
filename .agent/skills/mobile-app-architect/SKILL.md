---
name: mobile-app-architect
description: Guides mobile app development using Expo Go, ensuring seamless integration with the existing web application and backend.
---

# Mobile App Architect Skill

## 1. Overview

This skill ensures that mobile app development follows best practices for Expo-based development, maximizes code sharing with the web application, and avoids common pitfalls that lead to costly rewrites.

## 2. Trigger Conditions

Activate this skill when:

- Creating a new mobile app or feature.
- Adding a new library to the mobile app.
- Discussing mobile UX or platform-specific behavior.
- Debugging issues that only appear on mobile.

## 3. Core Principles

### Principle 1: Expo Go First

- Always start development with Expo Go for maximum speed.
- Only transition to Development Build when absolutely necessary.
- Before adding any library, check if it is Expo Go compatible.

### Principle 2: Code Sharing is King

- **90% of logic should be shared** between web and mobile.
- UI components may differ, but business logic, API calls, and validation MUST be shared.
- Use `packages/shared/` for all reusable code.

### Principle 3: Platform-Aware, Not Platform-Specific

- Avoid writing `if (Platform.OS === 'ios')` everywhere.
- Use platform-specific file extensions (`.ios.tsx`, `.android.tsx`, `.web.tsx`) only when necessary.
- Prefer responsive design over platform-specific layouts.

## 4. Development Workflow

### Step 1: Pre-Flight Check

Before starting mobile development:

1. Ensure `apps/mobile` directory exists with Expo initialized.
2. Verify `packages/shared` is correctly linked.
3. Run `npx expo start` and confirm Expo Go connects.

### Step 2: Feature Implementation

1. **API/Logic**: Implement in `packages/shared/` first. Test via web.
2. **Mobile UI**: Build the UI in `apps/mobile/`, importing shared logic.
3. **Test on Device**: Use Expo Go to verify on real hardware.

### Step 3: Library Vetting

Before adding any new library:

1. Check [Expo SDK docs](https://docs.expo.dev/versions/latest/) for native support.
2. Search community for "Expo Go" compatibility.
3. If it requires `pod install` or `config plugins`, **STOP and inform the user** that a Development Build will be needed.

## 5. Verification Checklist

- [ ] Is the feature working on both iOS and Android (test via Expo Go)?
- [ ] Is all business logic imported from `packages/shared/`?
- [ ] Are there any `Platform.OS` checks that could be avoided?
- [ ] Does the app launch without errors after a fresh `npx expo start`?

## 6. Common Issues & Solutions

### Issue: "This library requires native code"

- **Solution**: Check for an Expo-compatible alternative. If none exists, inform the user that a Development Build is required.

### Issue: "Works on web but crashes on mobile"

- **Cause**: Often due to CSS properties not supported in React Native (e.g., `grid`, `position: fixed`).
- **Solution**: Use `View`, `ScrollView`, `FlatList` instead of HTML elements. Avoid unsupported CSS.

### Issue: "Push notifications not working"

- **Cause**: Push notifications require proper certificates and cannot be fully tested in Expo Go.
- **Solution**: Use EAS Build for production testing.

## 7. Integration with Existing Skills

- **`git-flow-manager`**: Mobile changes follow the same branching strategy (`feat/mobile-xxx`).
- **`quality-integrity-gatekeeper`**: All shared code changes must maintain type safety.
- **`a11y-expert`**: Mobile UI must meet accessibility standards (touch targets > 44pt, etc.).

## 8. Reference

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [expo-router](https://expo.github.io/router/docs)
