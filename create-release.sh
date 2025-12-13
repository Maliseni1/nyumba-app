#!/bin/bash

# GitHub Release Creation Script
# This script creates a release on GitHub and uploads the APK file

REPO="Maliseni1/nyumba-app"
TAG="v1.0.0"
RELEASE_TITLE="Nyumba App v1.0.0 - Android Release"
RELEASE_NOTES="## Nyumba App v1.0.0 - Android Release

The first public release of Nyumba, a rental property marketplace platform.

### Features
- 🏠 Browse and search rental properties with advanced filters
- 📍 Location-based property discovery using interactive maps
- 💬 Real-time messaging with property owners
- ❤️ Save favorite listings for later
- 📱 Native Android app with Capacitor
- 🔐 Secure authentication with Google OAuth
- 💳 Integrated payment processing
- ⭐ Review and rating system

### What's New
- Complete frontend and backend implementation
- Production-ready mobile app (Android)
- GitHub Releases for direct APK distribution
- Comprehensive documentation and guides

### Installation
Download the APK file below and install on your Android device (Android 8.0+).

### Known Limitations
- iOS app coming Q1 2026
- App Store listing coming later

For bug reports and feature requests, visit: https://github.com/Maliseni1/nyumba-app/issues"

APK_FILE="releases/nyumba-v1.0.0-android.apk"

if [ ! -f "$APK_FILE" ]; then
    echo "❌ APK file not found: $APK_FILE"
    exit 1
fi

echo "ℹ️  Creating release $TAG for repository $REPO..."
echo "📦 APK file: $APK_FILE"
echo ""
echo "⚠️  You need a GitHub Personal Access Token to create the release."
echo "📋 Create one at: https://github.com/settings/tokens"
echo "   Required scopes: repo (all)"
echo ""
read -p "Enter your GitHub Personal Access Token: " GITHUB_TOKEN

if [ -z "$GITHUB_TOKEN" ]; then
    echo "❌ Token not provided. Exiting."
    exit 1
fi

# Create release
echo ""
echo "🚀 Creating release..."
RESPONSE=$(curl -s -X POST \
  -H "Authorization: token $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github.v3+json" \
  https://api.github.com/repos/$REPO/releases \
  -d "{
    \"tag_name\": \"$TAG\",
    \"name\": \"$RELEASE_TITLE\",
    \"body\": $(echo "$RELEASE_NOTES" | jq -R -s '.' | jq -c .),
    \"draft\": false,
    \"prerelease\": false
  }")

RELEASE_ID=$(echo $RESPONSE | jq -r '.id')

if [ "$RELEASE_ID" == "null" ] || [ -z "$RELEASE_ID" ]; then
    echo "❌ Failed to create release"
    echo "Response: $RESPONSE"
    exit 1
fi

echo "✅ Release created with ID: $RELEASE_ID"

# Upload APK
echo ""
echo "📤 Uploading APK file..."
UPLOAD_RESPONSE=$(curl -s -X POST \
  -H "Authorization: token $GITHUB_TOKEN" \
  -H "Content-Type: application/vnd.android.package-archive" \
  --data-binary @"$APK_FILE" \
  "https://uploads.github.com/repos/$REPO/releases/$RELEASE_ID/assets?name=$(basename $APK_FILE)")

ASSET_ID=$(echo $UPLOAD_RESPONSE | jq -r '.id')

if [ "$ASSET_ID" == "null" ] || [ -z "$ASSET_ID" ]; then
    echo "❌ Failed to upload APK"
    echo "Response: $UPLOAD_RESPONSE"
    exit 1
fi

echo "✅ APK uploaded successfully!"
echo ""
echo "🎉 Release is live!"
echo "📌 Download URL: https://github.com/$REPO/releases/download/$TAG/$(basename $APK_FILE)"
