# Vercel Deployment Guide - Wedding Camera Lock

## 🚀 Deploy Web Version to Vercel

This guide shows how to deploy the web version of your Wedding Camera Lock app to Vercel.

### Prerequisites
- GitHub account (free)
- Vercel account (free)
- Git installed

---

## Step 1: Create GitHub Repository

### Option A: From Command Line

```bash
# Navigate to project
cd C:\Users\User\RANDOM\WeddingCameraLock

# Initialize git (already done, but verify)
git status

# If not initialized:
# git init
# git add .
# git commit -m "Initial commit"
```

### Option B: Using GitHub Web Interface

1. Go to https://github.com/new
2. Enter repository name: `WeddingCameraLock`
3. Add description: `Wedding camera lock system using QR codes`
4. Choose: **Public** (for easy sharing)
5. Click "Create repository"

---

## Step 2: Push Code to GitHub

```bash
cd C:\Users\User\RANDOM\WeddingCameraLock

# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/WeddingCameraLock.git

# Rename branch to main
git branch -M main

# Push code
git push -u origin main
```

**Replace `YOUR_USERNAME` with your GitHub username**

---

## Step 3: Deploy to Vercel

### Quick Deploy (Easiest)

1. Go to https://vercel.com/new
2. Click **"Import Git Repository"**
3. Paste your GitHub repo URL:
   ```
   https://github.com/YOUR_USERNAME/WeddingCameraLock
   ```
4. Click **"Import"**
5. Configure settings (use defaults, then click "Deploy")

### Manual Deploy

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   cd C:\Users\User\RANDOM\WeddingCameraLock
   vercel --prod
   ```

3. Follow prompts:
   - Confirm project name: `wedding-camera-lock`
   - Set `app.json` as root directory
   - Accept defaults

---

## Step 4: Access Your Deployed App

After deployment completes, you'll get:

```
✅ Production: https://your-app-name.vercel.app
```

### Test the Web Version

1. Open link on your phone or computer
2. Try scanning QR codes
3. Test entry/exit flow
4. Test emergency unlock

---

## 🔧 Vercel Configuration (Optional)

Create `vercel.json` for custom configuration:

```json
{
  "buildCommand": "npm run web",
  "outputDirectory": ".expo/web",
  "env": {
    "EXPO_PUBLIC_ENV": "production"
  }
}
```

---

## 📊 Deployment Options Summary

### Web (Vercel - What We Just Did)
✅ Instant deployment
✅ Free hosting
✅ Automatic HTTPS
✅ Easy to share
❌ No actual camera access
❌ No real camera locking (web only)

### Mobile (EAS - For Real Testing)
✅ Real camera locking
✅ Actual phone hardware access
✅ Production-ready
❌ Requires build time
❌ May cost small amount

---

## 🔗 Share Your App

### Web Version Link
```
Share this link: https://your-app-name.vercel.app
Works in browser on any device
```

### Mobile Version (EAS)
```bash
# Build and get shareable link
eas build --platform android
eas build --platform ios
```

---

## 🚀 For Production Mobile Deployment

### Android (Google Play Store)
```bash
# Build
eas build --platform android

# Submit
eas submit --platform android
```

### iOS (Apple App Store)
```bash
# Build
eas build --platform ios

# Submit
eas submit --platform ios
```

---

## 📱 Testing Both Versions

**Web Version (Vercel):**
- Share link with anyone
- Works in browser
- No app store needed
- Limited camera access

**Mobile Version (EAS):**
- Real QR scanning
- Real camera locking
- Full functionality
- Requires app installation

**Recommended:** Deploy both!
1. Web for quick demos
2. Mobile for actual event use

---

## 🆘 Troubleshooting

### Deployment Fails
```bash
# Clear cache and retry
vercel --prod --force

# Or check logs
vercel logs your-app-name
```

### App Shows Blank Screen
1. Check browser console (F12)
2. Look for errors
3. Try clearing cache
4. Restart deployment

### QR Scanner Not Working on Web
- This is expected (web browsers have limited camera access)
- Use mobile version for real QR scanning
- Web version for UI demo only

### Build Takes Too Long
- Vercel caches dependencies
- First build slower, subsequent faster
- Typical: 2-5 minutes

---

## ✅ Verification Checklist

After deployment:

- [ ] Vercel shows "✓ Ready"
- [ ] Can access app in browser
- [ ] App loads without errors
- [ ] UI is visible and responsive
- [ ] Can see camera permission prompt
- [ ] Can navigate to scanner screen
- [ ] All buttons responsive

---

## 🎯 Next Steps

### Immediate
1. ✅ Deployed web version
2. Test in browser
3. Share web link

### For Event Day
1. Build mobile version (EAS)
2. Install on Android/iOS phones
3. Test QR scanning
4. Print QR codes
5. Brief staff

### Full Production
1. Deploy web to Vercel ✅ (Done)
2. Build mobile with EAS (Next)
3. Submit to App Stores (Optional)
4. Use at wedding event

---

## 📞 Support

**Vercel Issues:**
- Docs: https://vercel.com/docs
- Contact: https://vercel.com/support

**Expo Issues:**
- Docs: https://docs.expo.dev/
- EAS: https://eas.expo.dev/

**This Project:**
- See: QUICK_COMMANDS.md
- See: TECHNICAL_GUIDE.md

---

## 🎊 Congratulations!

Your Wedding Camera Lock app is now live on the web! 🎉

**Web Link:** `https://your-app-name.vercel.app`

Next: Build mobile version for actual QR scanning and camera locking.

Good luck with your wedding! 💕
