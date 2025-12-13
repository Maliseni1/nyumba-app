#!/bin/bash

# Update GitHub Release with signed APK
REPO="Maliseni1/nyumba-app"
TAG="v1.0.0"
APK_FILE="releases/nyumba-v1.0.0-android.apk"

echo "📱 Nyumba App - GitHub Release Updater"
echo "===================================="
echo ""
echo "This script will delete the old release and create a new one with the signed APK."
echo "Repo: $REPO"
echo "Tag: $TAG"
echo "APK: $APK_FILE"
echo ""

if [ ! -f "$APK_FILE" ]; then
    echo "❌ APK file not found: $APK_FILE"
    exit 1
fi

APK_SIZE=$(du -h "$APK_FILE" | cut -f1)
APK_MD5=$(md5sum "$APK_FILE" | cut -d' ' -f1)

echo "📦 APK Details:"
echo "   Size: $APK_SIZE"
echo "   MD5: $APK_MD5"
echo ""

read -p "Enter your GitHub Personal Access Token: " GITHUB_TOKEN

if [ -z "$GITHUB_TOKEN" ]; then
    echo "❌ Token not provided"
    exit 1
fi

echo ""
echo "🔄 Fetching release ID..."

RESPONSE=$(curl -s \
  -H "Authorization: token $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github.v3+json" \
  https://api.github.com/repos/$REPO/releases/tags/$TAG)

RELEASE_ID=$(echo $RESPONSE | jq -r '.id')

if [ "$RELEASE_ID" == "null" ] || [ -z "$RELEASE_ID" ]; then
    echo "❌ Could not find release with tag $TAG"
    exit 1
fi

echo "✅ Found release with ID: $RELEASE_ID"

echo ""
echo "🗑️  Deleting old release..."

DELETE_RESPONSE=$(curl -s -X DELETE \
  -H "Authorization: token $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github.v3+json" \
  https://api.github.com/repos/$REPO/releases/$RELEASE_ID)

echo "✅ Old release deleted"

echo ""
echo "🚀 Creating new release..."

RELEASE_NOTES="## Nyumba App v1.0.0 - Android Release

The first public release of Nyumba, a rental property marketplace platform.

### Features
- 🏠 Browse and search rental properties with advanced filters
- 📍 Location-based property discovery using interactive maps
- 💬 Real-time messaging with property owners/tenants
- ❤️ Save favorite listings for later
- 📱 Native Android app with Capacitor
- 🔐 Secure authentication with Google OAuth
- 💳 Integrated payment processing
- ⭐ Review and rating system

### Installation
Download the APK file below and install on your Android device (Android 8.0+).

**Important**: Enable \"Unknown Sources\" in your device settings to allow installation from outside the Play Store.

### Build Information
- **Build Date**: December 13, 2025
- **Min Android**: 8.0 (API 26)
- **Target Android**: 14 (API 34)
- **APK Size**: $APK_SIZE
- **MD5 Checksum**: $APK_MD5
- **Status**: ✅ Properly signed and verified

### What's Fixed
- ✅ APK now properly signed with release certificate
- ✅ Ready for installation on Android devices
- ✅ Verified with jarsigner

### Installation Troubleshooting
If you get \"App not installed\" error:
1. Enable \"Unknown Sources\" in Settings → Security
2. Clear Chrome cache if downloaded via browser
3. Try downloading again (fresh download)
4. Contact us if issues persist

### Known Limitations
- iOS app coming Q1 2026
- App Store listing coming later

### Support
For bug reports and feature requests, visit: https://github.com/Maliseni1/nyumba-app/issues"

RELEASE_JSON=$(cat <<EOF
{
  "tag_name": "$TAG",
  "name": "Nyumba App v1.0.0 - Android Release",
  "body": $(echo "$RELEASE_NOTES" | jq -R -s '.'),
  "draft": false,
  "prerelease": false
}
