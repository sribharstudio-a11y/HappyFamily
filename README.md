# Happy Family

A React Native / Expo demo app for family safety settings.

> Demo only: nothing on a device is blocked or monitored.

## Run locally

```sh
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for Android / `i` for iOS in the Expo terminal.

## Build an Android APK

1. Install the EAS CLI: `npm install --global eas-cli`.
2. Sign in to your Expo account: `eas login`.
3. Configure the project if prompted: `eas build:configure`.
4. Start an installable preview APK build: `eas build --platform android --profile preview`.
5. When the cloud build completes, open its build page and download the `.apk` artifact. Install it on an Android device.

The first build may ask you to create or select Android signing credentials. Expo can manage credentials for you.

This app is a demo. Its controls and sample alerts do not actually block or monitor device activity.
