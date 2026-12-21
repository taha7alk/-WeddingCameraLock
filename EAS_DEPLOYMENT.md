# EAS Deployment Guide - Wedding Camera Lock Mobile

This guide shows how to deploy the mobile app to iOS and Android using EAS (Expo Application Services).

---

## 🚀 Why EAS for Mobile?

✅ Cloud builds (no Android Studio/Xcode needed locally)
✅ Real QR scanning on actual phone
✅ Real camera locking functionality
✅ Easy to test with others
✅ Ready for App Store submission

---

## Step 1: Install EAS CLI

```bash
npm install -g eas-cli
```

Verify installation:
```bash
eas --version
```

---

## Step 2: Create Expo Account

Go to https://expo.dev and sign up:
1. Click "Sign Up"
2. Use Google, GitHub, or email
3. Confirm email
4. Create password

---

## Step 3: Login to EAS

```bash
cd C:\Users\User\RANDOM\WeddingCameraLock
eas login
```

Enter your Expo credentials when prompted.

---

## Step 4: Configure EAS

Create `eas.json` in project root:

```bash
eas build:configure
```

This creates `eas.json` with default settings.

---

## 🔨 Build for Android

### Build APK (Installation file)

```bash
eas build --platform android --local
```

Or use EAS cloud:
```bash
eas build --platform android
```

### Output Options

**Option 1: APK (Install directly on phone)**
```bash
eas build --platform android --type apk
```
- File: `app.apk`
- Install: Send to phone, tap to install
- Quickest for testing

**Option 2: AAB (Google Play Store)**
```bash
eas build --platform android --type app-bundle
```
- File: `app.aab`
- Use: Upload to Play Store
- For production

### Download & Test

1. Build completes in 5-10 minutes
2. Get download link from terminal
3. Download APK on Android phone
4. Tap to install
5. Launch app
6. Test QR scanning!

---

## 🍎 Build for iOS

### Prerequisites

- Apple Developer Account ($99/year)
- Or TestFlight (free for testers)

### Build IPA (For App Store)

```bash
eas build --platform ios
```

### Output Options

```bash
# For TestFlight (easiest for testing)
eas build --platform ios --type preview

# For App Store
eas build --platform ios --type app-store
```

### For TestFlight (Recommended for Testing)

```bash
eas build --platform ios --type preview
```

1. Build completes
2. Get TestFlight link
3. Send link to testers
4. Testers install via TestFlight app
5. Can test without App Store

---

## 📱 Quick Deploy - Android Only (Fastest)

For quick testing on Android phone:

```bash
cd C:\Users\User\RANDOM\WeddingCameraLock

# Build APK
eas build --platform android --type apk

# Wait for completion (5-10 mins)
# Get download link from terminal
# Download on Android phone
# Install by tapping file
```

**Done in 15 minutes!**

---

## 🔗 Share with Others

### Web Version (Instant)
Already deployed to Vercel - share the link.

### Android Version
1. Build with EAS
2. Get download link
3. Share link with others
4. They download and install APK

### iOS Version
1. Build with EAS (via TestFlight)
2. Send TestFlight link to testers
3. They install via TestFlight app
4. They can test your app

---

## 📊 EAS Build Status

Check build progress:

```bash
# View all builds
eas build:list

# View specific build
eas build:view <BUILD_ID>

# View logs
eas build:log <BUILD_ID>
```

---

## ✅ Testing Checklist

After build completes:

**On Phone:**
- [ ] App installs without errors
- [ ] App launches
- [ ] Can see camera permission prompt
- [ ] Grant camera permission
- [ ] Can see QR scanner
- [ ] Can scan QR codes
- [ ] Entry QR locks camera (red border)
- [ ] Exit QR unlocks camera (green border)
- [ ] Emergency unlock works
- [ ] All UI responsive

---

## 🚀 Submit to App Stores (Optional)

### Google Play Store

```bash
eas submit --platform android
```

Requires:
- Google Play Developer Account ($25 one-time)
- Signing key (EAS handles this)

### Apple App Store

```bash
eas submit --platform ios
```

Requires:
- Apple Developer Account ($99/year)
- TestFlight testing first

---

## 📋 Build Configuration (eas.json)

Default `eas.json` contents:

```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      },
      "ios": {
        "buildType": "simulator"
      }
    },
    "preview2": {
      "android": {
        "buildType": "apk"
      },
      "ios": {
        "buildType": "simulator"
      }
    },
    "preview3": {
      "android": {
        "buildType": "apk"
      },
      "ios": {
        "buildType": "simulator"
      }
    },
    "production": {
      "android": {
        "buildType": "app-bundle"
      },
      "ios": {
        "buildType": "app-store"
      }
    }
  }
}
```

---

## 🆘 Troubleshooting

### Build Fails
```bash
# Check error
eas build:log <BUILD_ID>

# Common fixes:
# 1. Clear cache
npm install
npm cache clean --force

# 2. Update dependencies
npm update

# 3. Retry build
eas build --platform android --clear-cache
```

### App Won't Install
- Check phone storage (need 100MB+)
- Uninstall old version first
- Try different USB cable (Android)

### App Crashes on Start
1. Check logs: `eas build:log <BUILD_ID>`
2. Verify permissions in `app.json`
3. Check native module compatibility

### Camera Permission Issues
- Android: Grant permission when prompted
- iOS: Check app permissions in Settings

---

## 💰 Costs

**EAS Builds:** Free tier available
- 30 build minutes/month
- Unlimited subsequent builds with paid plan

**App Store Submission:**
- Google Play: $25 one-time
- Apple App Store: $99/year

**Vercel (Web):** Free

---

## 🎯 Recommended Deployment Path

### For Testing
1. ✅ Deploy web to Vercel (done)
2. Build Android APK with EAS
3. Test on Android phone
4. Build iOS with TestFlight (optional)

### For Event
1. Android APK on 5-10 phones
2. Test all functionality
3. Print QR codes
4. Use at event

### For Production
1. Build both platforms
2. Submit to stores
3. Users download from Play Store/App Store

---

## 📱 Installation Instructions for Guests

### Android
1. Click download link
2. Install APK file
3. Grant camera permission
4. Done!

### iOS
1. Click TestFlight link
2. Install via TestFlight app
3. Grant camera permission
4. Done!

---

## ✨ Next Steps

### Right Now
```bash
cd C:\Users\User\RANDOM\WeddingCameraLock
eas login
eas build --platform android --type apk
```

### Then
- Wait for build (5-10 minutes)
- Download APK on Android phone
- Test app

### For Event
- Build iOS with TestFlight (optional)
- Distribute APK/TestFlight links to guests
- Test on day before
- Use at wedding!

---

## 🎊 You're Ready!

Your app can now be deployed to real phones with EAS.

**Next:** Run `eas build --platform android --type apk` to test!

Good luck with your wedding! 💕🎊
