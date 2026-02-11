# Expo Development Guidelines

This document provides comprehensive guidelines for mobile app development using Expo within the Antigravity ecosystem. Understanding these constraints and best practices is crucial for avoiding costly rewrites.

## 1. Expo Go vs Development Build

### Expo Go (Default)

- **What it is**: A pre-built app from the App Store/Play Store that runs your JS code.
- **Best for**: Rapid prototyping, early development, simple apps.
- **Limitation**: Cannot use native modules not included in Expo Go.

### Development Build (Custom)

- **What it is**: A custom-built version of Expo Go that includes any native modules you need.
- **When to use**: When you need features not supported by Expo Go.
- **How to create**: `npx expo run:ios` or `npx expo run:android` (requires native toolchain).

## 2. What Expo Go CANNOT Do

### Unsupported Libraries (Require Development Build)

| Category         | Library                        | Alternative in Expo Go                               |
| ---------------- | ------------------------------ | ---------------------------------------------------- |
| Firebase         | `react-native-firebase`        | Use `firebase` (JS SDK) or `expo-firebase-analytics` |
| In-App Purchase  | `react-native-iap`             | RevenueCat (requires Dev Build)                      |
| Bluetooth        | `react-native-ble-plx`         | Limited support via `expo-bluetooth`                 |
| Background Tasks | Advanced background processing | `expo-background-fetch` (limited)                    |
| Local DB (Fast)  | `Realm`, `WatermelonDB` (JSI)  | `expo-sqlite` or `@op-engineering/op-sqlite`         |
| Ads              | Some AdMob features            | Basic ads work, advanced features need Dev Build     |

### Hardware Limitations

- **Bluetooth Low Energy (BLE)**: Limited support.
- **NFC**: Not supported in Expo Go.
- **HealthKit/Health Connect**: Requires Development Build.

## 3. Common Gotchas (Web vs Mobile)

### CSS Differences

- `gap` in Flexbox: Requires React Native 0.71+.
- `z-index`: Behavior differs; use explicit stacking.
- `position: fixed`: Does not exist in React Native. Use `position: absolute` with layout calculations.
- `overflow: scroll`: Use `ScrollView` component instead.

### Navigation

- Web uses URL-based routing (e.g., Next.js pages).
- Mobile uses stack-based navigation (React Navigation).
- **Solution**: Use `expo-router` for unified file-based routing.

### Push Notifications

- Cannot be tested in Expo Go without additional setup.
- Requires EAS Build for production push certificates.

## 4. When to "Graduate" from Expo Go

Transition to a Development Build when:

1. **Config Plugins are required**: If a library's docs say "add this to `app.json` plugins", you need a Dev Build.
2. **App size is critical**: Expo Go includes all modules; Dev Build includes only what you use.
3. **Native SDK integration**: Ads, analytics, or payment SDKs often require native code.

## 5. Recommended Architecture (Universal App)

### Directory Structure

```
antigravity-starter-kit-v2/
├── apps/
│   ├── web/          # Next.js (existing)
│   └── mobile/       # Expo (new)
├── packages/
│   └── shared/       # Shared code (types, utils, API client)
└── .agent/
```

### Code Sharing Strategy

1. **Types**: Define in `packages/shared/types/`.
2. **API Client**: Create a unified client in `packages/shared/api/`.
3. **Validation (Zod)**: Share schemas between web and mobile.
4. **State Management**: Use Zustand or Jotai (works on both platforms).

## 6. Development Workflow

1. **Start Expo**: `cd apps/mobile && npx expo start`
2. **Open Expo Go**: Scan QR code with your phone.
3. **Hot Reload**: Changes appear instantly on device.
4. **Debug**: Use React Native Debugger or Flipper.

## 7. Checklist Before Adding a Library

- [ ] Does the library's README mention "native code" or "pod install"?
- [ ] Does it require a `config plugin` in `app.json`?
- [ ] Is it listed in the [Expo SDK](https://docs.expo.dev/versions/latest/)?
- [ ] If "no" to the above, you likely need a Development Build.
