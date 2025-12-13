# GitHub Releases Setup Guide

This guide explains how to create and manage GitHub releases for Nyumba app builds.

## Creating a GitHub Release

### Option 1: Using GitHub Web Interface

1. **Navigate to Releases**:
   - Go to `https://github.com/Maliseni1/nyumba-app/releases`
   - Click "Draft a new release"

2. **Fill in Release Information**:
   - **Tag version**: `v1.0.0` (must match git tag)
   - **Release title**: `Nyumba App v1.0.0 - Android Release`
   - **Description**: Add release notes and features
   - **Target**: Select branch (usually `main` or `master`)

3. **Upload Files**:
   - Click "Attach binaries by dropping them here or selecting them"
   - Upload APK file: `nyumba-v1.0.0-android.apk`
   - For iOS: `nyumba-v1.1.0-ios.ipa` (when ready)

4. **Configure Release Options**:
   - **Pre-release**: Check if beta/test version
   - **Draft**: Uncheck when ready to publish
   - Click "Publish release"

### Option 2: Using GitHub CLI

```bash
# Install GitHub CLI (if not already installed)
# https://cli.github.com/

# Create release with file
gh release create v1.0.0 \
  --title "Nyumba App v1.0.0" \
  --notes "See RELEASE_NOTES.md for details" \
  releases/nyumba-v1.0.0-android.apk

# Create release as draft
gh release create v1.0.0 \
  --draft \
  --title "Nyumba App v1.0.0 (Draft)" \
  releases/nyumba-v1.0.0-android.apk

# Upload additional files to existing release
gh release upload v1.0.0 \
  releases/nyumba-v1.1.0-ios.ipa
```

### Option 3: Using curl (API)

```bash
# Get GitHub token from https://github.com/settings/tokens
# Requires: repo, write:packages scopes

GITHUB_TOKEN="your_token_here"
OWNER="Maliseni1"
REPO="nyumba-app"
RELEASE_ID="12345678"  # Get from API or web interface

# Upload file to release
curl -X POST \
  -H "Authorization: token $GITHUB_TOKEN" \
  -H "Content-Type: application/octet-stream" \
  --data-binary @releases/nyumba-v1.0.0-android.apk \
  "https://uploads.github.com/repos/$OWNER/$REPO/releases/$RELEASE_ID/assets?name=nyumba-v1.0.0-android.apk"
```

## Versioning Strategy

### Release Format
- **v1.0.0** - Production release (Android)
- **v1.1.0** - Production release (iOS, Q1 2026)
- **v1.0.0-beta.1** - Beta/prerelease
- **v1.0.0-rc.1** - Release candidate

### Git Tags
```bash
# Create annotated tag (recommended)
git tag -a v1.0.0 -m "Nyumba App v1.0.0 Release"

# Push tags
git push origin v1.0.0

# Or push all tags
git push origin --tags

# List tags
git tag -l
git show v1.0.0  # View tag details
```

## Release Notes Template

```markdown
# Nyumba App v1.0.0

**Release Date**: December 13, 2025

## 🎉 What's New

### Features
- ✅ GPS-powered property discovery
- ✅ Real-time messaging with Socket.io
- ✅ Camera integration for listings
- ✅ Save favorite properties
- ✅ Interactive property maps
- ✅ User authentication with Google OAuth
- ✅ Property management dashboard
- ✅ Rewards and points system
- ✅ Community forum

### Platform Support
- 📱 **Android 8.0+** (APK available)
- 🍎 **iOS 14.0+** (Coming Q1 2026)
- 🌐 **Web** (Always available)

## 📥 Downloads

### Android
- **File**: `nyumba-v1.0.0-android.apk`
- **Size**: 9.9 MB
- **Minimum**: Android 8.0
- **Download**: See Assets section below

### iOS
- **Status**: Coming Soon (TestFlight Beta Q1 2026)
- **Expected**: Q1 2026

## 🐛 Bug Fixes
- Fixed location permission handling
- Improved offline stability
- Enhanced message notifications
- Better error messages

## 📋 Installation Instructions

### Android APK
1. Download `nyumba-v1.0.0-android.apk` from Assets
2. Enable "Unknown Sources" in Settings > Security
3. Open downloaded file and tap Install
4. Launch Nyumba from app drawer

### Full Installation Guide
See [GITHUB_RELEASES.md](../GITHUB_RELEASES.md) for detailed instructions and troubleshooting.

## 🙏 Thanks

Thanks to all contributors and beta testers!

## 📝 Version History

| Version | Release Date | Platform | Status |
|---------|-------------|----------|--------|
| v1.0.0  | Dec 13, 2025 | Android  | ✅ Released |
| v1.1.0  | Q1 2026     | iOS      | 🔄 In Development |
| v1.2.0  | Q2 2026     | Both     | 📋 Planned |

## 📧 Support

- **Issues**: [GitHub Issues](https://github.com/Maliseni1/nyumba-app/issues)
- **Email**: support@nyumba.app
- **Chat**: In-app support feature

## 📄 License

This project is licensed under the MIT License. See [LICENSE](../LICENSE) for details.

---

**Need help?** Check out our [Installation Guide](../GITHUB_RELEASES.md) or [contact support](mailto:support@nyumba.app).
```

## Download Links

Users can download files from releases using direct links:

```
# Android APK
https://github.com/Maliseni1/nyumba-app/releases/download/v1.0.0/nyumba-v1.0.0-android.apk

# iOS IPA (when available)
https://github.com/Maliseni1/nyumba-app/releases/download/v1.1.0/nyumba-v1.1.0-ios.ipa

# All releases
https://github.com/Maliseni1/nyumba-app/releases
```

## Updating Download Links in App

After creating a release, update these files with download links:

1. **Mobile App Pages** (`nyumba-frontend/src/pages/MobileAppPage.jsx`):
   ```javascript
   const downloadLinks = {
     android: 'https://github.com/Maliseni1/nyumba-app/releases/download/v1.0.0/nyumba-v1.0.0-android.apk',
     ios: 'https://github.com/Maliseni1/nyumba-app/releases/download/v1.1.0/nyumba-v1.1.0-ios.ipa',
   };
   ```

2. **Components** (`nyumba-frontend/src/components/MobileAppDownload.jsx`):
   - Same download links as above

3. **Website README**:
   - Add download button links
   - Update version numbers
   - Include installation instructions

## Automated Releases (GitHub Actions)

### Example Workflow

Create `.github/workflows/release.yml`:

```yaml
name: Create Release

on:
  push:
    tags:
      - 'v*'

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Create Release
        uses: softprops/action-gh-release@v1
        with:
          files: releases/*
          draft: false
          prerelease: false
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

## Best Practices

1. **Always create git tag before release**:
   ```bash
   git tag -a v1.0.0 -m "Release message"
   git push origin v1.0.0
   ```

2. **Test release before publishing**:
   - Create as draft first
   - Download and verify files
   - Then publish

3. **Include detailed release notes**:
   - Features added
   - Bugs fixed
   - Breaking changes
   - Installation instructions

4. **Semantic versioning**:
   - MAJOR.MINOR.PATCH
   - v1.0.0 = first stable release
   - v1.1.0 = new features (backward compatible)
   - v1.0.1 = bug fixes (backward compatible)

5. **Keep releases organized**:
   - One release per version
   - Include all relevant files
   - Add comprehensive notes
   - Link to full changelog

## Managing Multiple Releases

### Current Release Structure

```
v1.0.0 (Android)
├── nyumba-v1.0.0-android.apk
├── RELEASE_NOTES.md
└── Installation guide

v1.1.0 (iOS - Coming Q1 2026)
├── nyumba-v1.1.0-ios.ipa
├── RELEASE_NOTES.md
└── Installation guide
```

### Draft Releases

Use drafts for work-in-progress:
```bash
gh release create v1.1.0 \
  --draft \
  --title "Nyumba v1.1.0 (iOS) - In Progress"
```

### Pre-releases

Mark beta versions:
```bash
gh release create v1.1.0-beta.1 \
  --prerelease \
  --title "Nyumba v1.1.0 Beta 1"
```

## Deleting/Editing Releases

### Via Web Interface
1. Go to Release
2. Click "..." menu
3. Select "Delete"

### Via CLI
```bash
gh release delete v1.0.0 --yes
```

### Edit Release
```bash
gh release edit v1.0.0 \
  --title "Updated Title" \
  --notes "Updated notes"
```

## Monitoring Releases

### Download Statistics
- GitHub provides download counts per release
- View in release page (under assets)
- Use analytics to track adoption

### Release API
```bash
# Get latest release
curl https://api.github.com/repos/Maliseni1/nyumba-app/releases/latest

# Get all releases
curl https://api.github.com/repos/Maliseni1/nyumba-app/releases

# Get specific release
curl https://api.github.com/repos/Maliseni1/nyumba-app/releases/tags/v1.0.0
```

## Support & Troubleshooting

### Upload Issues

**File too large**:
- GitHub has 2GB per file limit
- Use zip compression if needed
- Consider CloudFront CDN for large files

**Upload fails**:
```bash
# Using CLI with retry
for i in {1..3}; do gh release upload v1.0.0 file.apk && break; done
```

### Link Issues

**Direct download not working**:
- Ensure release is published (not draft)
- Check URL format: `/download/v1.0.0/filename`
- Files must be attached to release

**Download tracking**:
- GitHub counts downloads automatically
- View in release page under assets
- Use UTM parameters for custom tracking

## Next Steps

1. ✅ Created v1.0.0 release with Android APK
2. ⏳ Build iOS IPA (requires macOS + Xcode)
3. ⏳ Create v1.1.0 release with iOS IPA
4. ⏳ Set up continuous deployment with GitHub Actions
5. ⏳ Add release automation to CI/CD pipeline

---

**Last Updated**: December 13, 2025  
**Current Release**: v1.0.0 (Android)  
**Next Release**: v1.1.0 (iOS, Q1 2026)
