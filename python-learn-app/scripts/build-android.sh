#!/usr/bin/env bash
# Builds the signed release APK and copies it to ../releases/python-learn-app.apk.
# Signing is read from ~/.config/pyquest/android-signing/keystore.properties (not tracked).
set -euo pipefail
cd "$(dirname "$0")/.."
export ANDROID_HOME="${ANDROID_HOME:-$HOME/Android/Sdk}"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
npm run build
npx cap sync android
npm run android:assets
(cd android && ./gradlew assembleRelease --no-daemon)
cp android/app/build/outputs/apk/release/app-release.apk ../releases/python-learn-app.apk
echo "APK written to ../releases/python-learn-app.apk"
