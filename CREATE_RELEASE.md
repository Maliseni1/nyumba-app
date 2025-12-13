# Creating GitHub Releases for Nyumba App

This document provides step-by-step instructions for creating and managing GitHub releases.

## Quick Start: Create v1.0.0 Release (Android)

### Step 1: Go to GitHub Releases Page

1. Navigate to: https://github.com/Maliseni1/nyumba-app/releases
2. Click "Create a new release" or "Draft a new release"

### Step 2: Fill in Release Details

- **Tag**: `v1.0.0` (already created, just select from dropdown)
- **Release title**: `Nyumba App v1.0.0 - Android Release`
- **Description**: Copy from template below

### Step 3: Add Release Description

```markdown
# Nyumba App v1.0.0

🎉 **Initial Release** - December 13, 2025

## ✨ What's New

### Core Features
- ✅ GPS-powered property discovery
- ✅ Real-time messaging with Socket.io
- ✅ Camera integration for property photos
- ✅ Save and manage favorite listings
- ✅ Interactive property maps with Leaflet
- ✅ User authentication with Google OAuth
- ✅ Property management dashboard (Landlords)
- ✅ Rewards and points system
- ✅ Community forum for discussions

### Platform Support
- 📱 **Android 8.0+** - APK available
- 🌐 **Web** - Responsive design
- 🍎 **iOS** - Coming Q1 2026 with TestFlight beta

## 📥 Installation

### Android APK Installation
1. Download `nyumba-v1.0.0-android.apk` from Assets section
2. Enable "Unknown Sources" in Settings > Security
3. Open downloaded file and tap Install
4. Launch Nyumba from app drawer

**Requirements**: Android 8.0 or higher

See [Installation Guide](https://github.com/Maliseni1/nyumba-app/blob/master/GITHUB_RELEASES.md) for detailed instructions and troubleshooting.

## 📊 Technical Details

### Backend Stack
- Node.js/Express REST API
- MongoDB Atlas database
- Socket.io real-time communication
- Firebase Admin SDK for push notifications
- Cloudinary for image/video storage
- Stripe for payment processing

### Frontend Stack
- React 18 with Vite
- React Router v6 for navigation
- Capacitor for mobile bridge
- Tailwind CSS for styling
- Axios for HTTP client

### Native Features
- Geolocation API for GPS search
- Camera access for photo uploads
- Push notifications
- Google OAuth integration

## 🐛 Known Issues & Limitations

- iOS app not yet available (coming Q1 2026)
- Offline browsing not yet implemented
- Biometric login requires iOS/Android enhancements

## 📈 Release Timeline

| Version | Date | Platform | Status |
|---------|------|----------|--------|
| v1.0.0  | Dec 13, 2025 | Android | ✅ Released |
| v1.1.0  | Q1 2026 | iOS | 🔄 Development |
| v1.2.0  | Q2 2026 | Both | 📋 Planned |

## 🙏 Credits

Built with ❤️ by the Nyumba team.

## 📞 Support & Feedback

- **Issues**: [Report a bug](https://github.com/Maliseni1/nyumba-app/issues)
- **Discussions**: [Ask a question](https://github.com/Maliseni1/nyumba-app/discussions)
- **Email**: support@nyumba.app

## 📄 License

MIT License - See [LICENSE](../LICENSE) for details.

---

**Happy house hunting! 🏠**
```

### Step 4: Upload APK File

1. Click "Attach binaries by dropping them here or selecting them"
2. Navigate to and select: `/releases/nyumba-v1.0.0-android.apk`
3. Wait for upload to complete

### Step 5: Configure Release Options

- ✅ **Publish release** (uncheck "Draft" if checked)
- Leave "Create discussion" unchecked (for now)
- Leave "Generate release notes automatically" unchecked

### Step 6: Create Release

Click "Publish release" button

---

## Creating Future Releases

### For v1.1.0 (iOS - Q1 2026)

1. Create iOS build on macOS with Xcode
2. Export IPA file: `nyumba-v1.1.0-ios.ipa`
3. Create new release for tag `v1.1.0`
4. Upload both APK and IPA files
5. Update release description with iOS features

### For v1.2.0+ (Updates)

1. Make code changes
2. Update version in:
   - `nyumba-frontend/capacitor.config.ts`
   - `nyumba-frontend/android/app/build.gradle`
   - Xcode project settings
3. Build new APK/IPA
4. Create git tag: `git tag -a v1.2.0 -m "Release message"`
5. Push tag: `git push origin v1.2.0`
6. Create release on GitHub
7. Upload files

---

## Managing Releases After Creation

### Editing a Release

1. Go to release page
2. Click "Edit" (pencil icon)
3. Update details
4. Click "Save changes"

### Deleting a Release

1. Go to release page
2. Click "..." menu (three dots)
3. Select "Delete"
4. Confirm deletion

### Re-uploading Files

1. Go to release page
2. Delete existing file (click X next to filename)
3. Upload new file
4. Save

---

## Download URLs

After creating release, share these direct download links:

```
Android APK v1.0.0:
https://github.com/Maliseni1/nyumba-app/releases/download/v1.0.0/nyumba-v1.0.0-android.apk

iOS IPA v1.1.0 (when available):
https://github.com/Maliseni1/nyumba-app/releases/download/v1.1.0/nyumba-v1.1.0-ios.ipa

All Releases:
https://github.com/Maliseni1/nyumba-app/releases
```

---

## Update App Download Links

After creating release, update in app:

### 1. MobileAppPage.jsx
```javascript
const downloadLinks = {
  android: 'https://github.com/Maliseni1/nyumba-app/releases/download/v1.0.0/nyumba-v1.0.0-android.apk',
  ios: 'https://github.com/Maliseni1/nyumba-app/releases/download/v1.1.0/nyumba-v1.1.0-ios.ipa',
};
```

### 2. MobileAppDownload.jsx
```javascript
const downloadLinks = {
  android: 'https://github.com/Maliseni1/nyumba-app/releases/download/v1.0.0/nyumba-v1.0.0-android.apk',
  ios: 'https://github.com/Maliseni1/nyumba-app/releases/download/v1.1.0/nyumba-v1.1.0-ios.ipa',
};
```

---

## CI/CD Integration (Optional)

Use GitHub Actions to automate releases:

Create `.github/workflows/release.yml`:

```yaml
name: Create Release
on:
  push:
    tags:
      - 'v*'

jobs:
  create-release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Create Release
        uses: softprops/action-gh-release@v1
        with:
          files: releases/*
          draft: false
          prerelease: false
```

---

## Troubleshooting

### Release not showing up
- Wait 5-10 seconds for page refresh
- Check that tag matches release tag
- Ensure release is published (not draft)

### Download link returns 404
- Verify file exists in release assets
- Check exact filename spelling
- Ensure release is published

### File upload fails
- File size must be < 2GB
- Check your internet connection
- Try uploading via web interface instead of API

---

## Next Steps

1. ✅ **Create v1.0.0 Release** with Android APK
2. ⏳ **Update download links** in app (if not already done)
3. ⏳ **Build iOS app** on macOS
4. ⏳ **Create v1.1.0 Release** with iOS IPA
5. ⏳ **Share release links** on website/marketing

---

**Ready to create the release?** Follow the Quick Start steps above!

**Last Updated**: December 13, 2025
