# Wedding Camera Lock - Quick Commands Reference

## 🚀 Development Commands

### Installation & Setup
```bash
# Navigate to project
cd WeddingCameraLock

# Install dependencies (do this first)
npm install

# Install Expo globally (if needed)
npm install -g expo-cli

# Install EAS for building (optional)
npm install -g eas-cli
```

### Running the App

**For Quick Testing (Browser)**
```bash
npm run web
```

**For Android Device/Emulator**
```bash
npm run android
# or
expo run android
```

**For iOS Device/Simulator (macOS only)**
```bash
npm run ios
# or
expo run ios
```

**Start development server**
```bash
npm start
# Then choose: a (Android), i (iOS), w (web), or q (quit)
```

## 🏗️ Building for Production

### Android Build
```bash
# Using EAS (recommended)
npm run build:android

# Or local build
npm run android -- --variant release

# Or direct APK
./gradlew assembleRelease
```

### iOS Build
```bash
# Using EAS (recommended)
npm run build:ios

# Or local build (macOS only)
npm run ios -- --release
```

### Both Platforms
```bash
npm run build:all
```

## 📤 Submitting to App Stores

### iOS App Store
```bash
npm run submit:ios
# or
eas submit --platform ios
```

### Google Play Store
```bash
npm run submit:android
# or
eas submit --platform android
```

## 🔧 Development Utilities

### Generate QR Codes
```bash
# Generate sample QR codes
npm run generate-qr

# Using qrcode CLI (after npm install -g qrcode)
qrcode "WEDDING-ENTRY" > entry-qr.png
qrcode "WEDDING-EXIT" > exit-qr.png
```

### Type Checking
```bash
npm run type-check
```

### Linting
```bash
npm run lint
```

### Reset Project
```bash
npm run reset-project
```

## 🧹 Cleanup Commands

### Clear Node Modules & Reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### Clear Expo Cache
```bash
expo start -c
```

### Clear Android Build Cache
```bash
cd android
./gradlew clean
cd ..
```

### Clear iOS Build Cache (macOS)
```bash
cd ios
xcodebuild clean
cd ..
rm -rf ~/Library/Developer/Xcode/DerivedData
```

## 📋 Project Navigation

### Key Files to Edit

**Main App Screen**
```bash
src/app/index.tsx
```

**QR Scanner Component**
```bash
src/components/QRScanner.tsx
```

**Camera Lock Logic**
```bash
src/services/CameraLockService.ts
```

**State Management**
```bash
src/store/cameraStore.ts
```

**App Configuration**
```bash
app.json
```

**Dependencies**
```bash
package.json
```

## 🧪 Testing Commands

### Run Tests
```bash
npm test
```

### Run with Coverage
```bash
npm test -- --coverage
```

### Run Specific Test
```bash
npm test -- QRScanner.test.tsx
```

## 🐛 Debugging

### iOS Debugger (macOS)
```bash
npm run ios
# Then: Cmd+D in simulator or shake device
```

### Android Debugger
```bash
npm run android
# Then: Cmd+M in emulator or shake device
```

### React Native Debugger
```bash
# Install
npm install -g react-native-debugger

# Run
react-native-debugger
```

## 📊 Analyzing App

### Bundle Size
```bash
npm run build:android -- --analyze
# or
npm run build:ios -- --analyze
```

### Device Logs
```bash
# Android
adb logcat | grep "CameraBlocker"

# iOS
xcrun simctl spawn booted log stream --predicate 'eventMessage contains[cd] "CameraBlocker"'
```

## 🎯 Pre-Event Checklist Commands

```bash
# 1. Install dependencies
npm install

# 2. Test on web
npm run web

# 3. Build for Android (if needed)
npm run build:android

# 4. Build for iOS (if needed, macOS only)
npm run build:ios

# 5. Generate QR codes
npm run generate-qr

# 6. Type check everything
npm run type-check

# 7. Lint code
npm run lint
```

## 📱 Device Management

### Android Device

**Connect via USB**
```bash
# Check connected devices
adb devices

# Install APK
adb install path/to/app.apk

# Uninstall app
adb uninstall com.wedding.cameralock

# View logs
adb logcat
```

### iOS Device (macOS)

**Using Xcode**
```bash
# Launch Xcode
open -a Xcode
# Then: Product > Run (or Cmd+R)
```

**Using xcrun**
```bash
# Install on device
xcrun xcodebuild -scheme WeddingCameraLock install

# View logs
log stream --predicate 'process == "WeddingCameraLock"'
```

## 🔗 Useful Links

```bash
# Open documentation
# Expo Docs
open https://docs.expo.dev/

# React Native Docs
open https://reactnative.dev/

# Zustand GitHub
open https://github.com/pmndrs/zustand

# This project docs
open README_WEDDING_APP.md
open ADMIN_GUIDE.md
open TECHNICAL_GUIDE.md
open PROJECT_SUMMARY.md
```

## ⚡ Common Troubleshooting Commands

### "Module not found" error
```bash
npm install
npm start -c
```

### "Permission denied" on Android
```bash
adb reverse tcp:8081 tcp:8081
npm run android
```

### "Simulators won't start" on iOS
```bash
# Reset simulator
xcrun simctl erase all
# or
open -a "Simulator"
```

### "Out of memory" during build
```bash
# Increase Java heap for Android
export _JAVA_OPTIONS="-Xmx4g"
npm run android
```

### "Module rebuild failed"
```bash
# Clean and reinstall
rm -rf node_modules package-lock.json
npm install
npm run android  # or npm run ios
```

## 📦 npm Scripts Summary

```bash
npm start              # Start dev server
npm run android        # Run on Android
npm run ios           # Run on iOS
npm run web           # Run on web
npm run build:ios     # Build for iOS
npm run build:android # Build for Android
npm run build:all     # Build for all platforms
npm run submit:ios    # Submit to iOS App Store
npm run submit:android # Submit to Google Play
npm run generate-qr   # Generate sample QR codes
npm run type-check    # Check TypeScript types
npm run lint          # Lint code
npm run reset-project # Reset to defaults
npm test              # Run tests
npm install           # Install dependencies
```

## 🎊 Event Day Commands

```bash
# Morning - Final test
npm run web

# If issues found, debug
npm start
# (Then Cmd+M or Cmd+D in app)

# Generate fresh QR codes if needed
npm run generate-qr

# Monitor app during event
adb logcat | grep "Wedding"  # Android
# or
xcrun simctl spawn booted log stream  # iOS
```

## 📞 Getting Help

**If something breaks:**

1. Check error message
2. Run:
   ```bash
   npm run reset-project
   npm install
   npm start -c
   ```
3. Try on different device
4. Check documentation files:
   - README_WEDDING_APP.md
   - ADMIN_GUIDE.md
   - TECHNICAL_GUIDE.md

**Key Documentation:**
- Main: `README_WEDDING_APP.md`
- Setup: `ADMIN_GUIDE.md`
- Dev: `TECHNICAL_GUIDE.md`
- Summary: `PROJECT_SUMMARY.md`
- Checklist: `LAUNCH_CHECKLIST.md`

## 💡 Tips

**Faster Reload**
```bash
npm start
# Then press 'r' to reload
```

**Remote Device Testing**
```bash
# Android
adb reverse tcp:8081 tcp:8081
npm run android

# iOS
npm run ios
# (Automatic on physical device)
```

**Monitor Performance**
```bash
npm run android
# Then Cmd+M → "Perf Monitor" in React Native Debugger
```

**Generate QR Codes Programmatically**
```bash
npm install qrcode
node -e "const qr = require('qrcode'); qr.toFile('code.png', 'WEDDING-ENTRY')"
```

---

**Save this file for quick reference!** 📋
