# 📱 Nyumba App Release Guide

**Quick Reference for Creating and Managing GitHub Releases**

---

## 🎯 5-Minute Quick Start

### Step 1: Go to GitHub Releases
```
https://github.com/Maliseni1/nyumba-app/releases
```

### Step 2: Create New Release
- Click **"Create a new release"** button
- Or click **"Draft a new release"** to create as draft first

### Step 3: Fill in Details
```
Tag version: v1.0.0 (select from dropdown)
Release title: Nyumba App v1.0.0 - Android Release
Description: [Copy from template below]
Target: master (default)
```

### Step 4: Upload APK
- Click **"Attach binaries by dropping them here or selecting them"**
- Navigate to: `/releases/nyumba-v1.0.0-android.apk`
- Wait for upload to complete

### Step 5: Publish
- Click **"Publish release"** button
- Release is now live! ✅

---

## 📝 Release Description Template

Copy and paste this into the release description:

```markdown
# Nyumba App v1.0.0

🎉 **Initial Release** - December 13, 2025

## ✨ Features

- ✅ GPS-powered property discovery
- ✅ Real-time messaging with Socket.io
- ✅ Camera integration for property photos
- ✅ Save and manage favorite listings
- ✅ Interactive property maps
- ✅ User authentication (Google OAuth)
- ✅ Property management dashboard
- ✅ Community forum
- ✅ Rewards and points system

## 📥 Installation

### Android
1. Download `nyumba-v1.0.0-android.apk` from Assets below
2. Enable "Unknown Sources" in Settings > Security
3. Open downloaded file and tap Install
4. Launch Nyumba

**Requirements**: Android 8.0 or higher

See [Installation Guide](https://github.com/Maliseni1/nyumba-app/blob/master/GITHUB_RELEASES.md) for detailed instructions.

## 📊 Platform Support
- 📱 **Android 8.0+** - APK available
- 🌐 **Web** - Responsive design
- 🍎 **iOS** - Coming Q1 2026

## 🙏 Thanks
Built with ❤️ by the Nyumba team.

## 📞 Support
- Issues: https://github.com/Maliseni1/nyumba-app/issues
- Email: support@nyumba.app
```

---

## 📥 File Location

**APK File Path**:
```
/home/maliseni/Documents/Projects/nyumba-app/releases/nyumba-v1.0.0-android.apk
```

**File Details**:
- Size: 9.9 MB
- MD5: 69fdc465c8ab2a2251295cce2352260c
- Built: December 13, 2025

---

## 🔗 Direct Download Link

Once release is published, users can download from:

```
https://github.com/Maliseni1/nyumba-app/releases/download/v1.0.0/nyumba-v1.0.0-android.apk
```

---

## ✅ Verification Checklist

After publishing release, verify:

- [ ] Release page loads at: https://github.com/Maliseni1/nyumba-app/releases/tag/v1.0.0
- [ ] APK file appears in Assets section
- [ ] File size shows as 9.9 MB
- [ ] Download link works
- [ ] Release description displays correctly

---

## 🚀 Next Release (v1.1.0 - iOS)

### Timeline
- **Build Date**: Q1 2026
- **Requirements**: macOS + Xcode
- **Instructions**: See `.github/iOS_BUILD_GUIDE.md`

### Files to Upload
```
nyumba-v1.1.0-ios.ipa (iOS app)
nyumba-v1.0.0-android.apk (Updated Android)
```

---

## 📊 Release Tracking

### Current Releases
- ✅ **v1.0.0** (Dec 13, 2025) - Android APK
- ⏳ **v1.1.0** (Q1 2026) - iOS TestFlight
- ⏳ **v1.2.0** (Q2 2026) - Enhanced features

### Download Counts
GitHub automatically tracks downloads. Check:
1. Go to release page
2. Look under Assets section
3. Download count next to filename

---

## 🎯 Marketing Links

Share these links with users:

```
All Releases:
https://github.com/Maliseni1/nyumba-app/releases

v1.0.0 Release:
https://github.com/Maliseni1/nyumba-app/releases/tag/v1.0.0

Direct APK Download:
https://github.com/Maliseni1/nyumba-app/releases/download/v1.0.0/nyumba-v1.0.0-android.apk

Repository:
https://github.com/Maliseni1/nyumba-app
```

---

## 🔐 Release Signing (Advanced)

For production releases, consider signing the APK:

```bash
# Create signing key (one-time)
keytool -genkey -v -keystore nyumba.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias nyumba_release

# Sign APK
jarsigner -verbose -sigalg MD5withRSA -digestalg SHA1 \
  -keystore nyumba.keystore \
  app-release-unsigned.apk nyumba_release

# Verify signature
jarsigner -verify -verbose app-release.apk
```

---

## 📋 Release Checklist

Before publishing each release:

- [ ] Code is pushed to GitHub
- [ ] Git tag created (v1.0.0)
- [ ] APK/IPA file built
- [ ] File size verified
- [ ] Download links tested
- [ ] Release description written
- [ ] Screenshots ready (for app stores)
- [ ] Version number updated in code

---

## 🆘 Troubleshooting

### Release Not Showing
- Wait 10 seconds and refresh page
- Check tag matches release tag
- Ensure release is published (not draft)

### Download Link Returns 404
- Check APK filename spelling
- Verify file uploaded to release
- Ensure release is published

### File Upload Fails
- Check internet connection
- Ensure file is < 2GB
- Try uploading via web interface only

---

## 📞 Support Resources

- **GitHub Issues**: https://github.com/Maliseni1/nyumba-app/issues
- **Documentation**: See `GITHUB_RELEASES.md`
- **Email**: support@nyumba.app

---

## 🎉 Success!

Once your release is published:

1. ✅ Users can download APK from GitHub
2. ✅ Share release link on social media
3. ✅ Monitor download counts
4. ✅ Collect user feedback
5. ✅ Plan next version

---

**Quick Links**:
- 📌 [CREATE_RELEASE.md](CREATE_RELEASE.md) - Detailed creation steps
- 📌 [GITHUB_RELEASES.md](GITHUB_RELEASES.md) - Full release management guide
- 📌 [RELEASE_SUMMARY.md](RELEASE_SUMMARY.md) - Complete release summary
- 📌 [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) - Full checklist

---

**Last Updated**: December 13, 2025  
**Status**: Ready to Release! 🚀
