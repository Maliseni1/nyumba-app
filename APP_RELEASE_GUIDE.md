# Nyumba App Release Guide

This guide covers the complete process for releasing the Nyumba app on Google Play Store (Android) and Apple App Store (iOS).

## Prerequisites

### Required Tools
- **Android**: Android Studio, JDK 17+, Android SDK (API 34+)
- **iOS**: Xcode 14+, CocoaPods, Apple Developer Account
- **Both**: Node.js 18+, Capacitor CLI

### Developer Accounts
- **Android**: Google Play Developer Account ($25 one-time fee)
- **iOS**: Apple Developer Program ($99/year)

### Current App Configuration
- **App ID (Android)**: `com.nyumba.app`
- **App Name**: Nyumba
- **Version**: 1.0.0
- **Backend API**: https://nyumba-api.onrender.com (update in capacitor.config.ts)

---

## Part 1: Prepare for Release

### 1.1 Update App Version
Edit `nyumba-frontend/android/app/build.gradle`:
```gradle
defaultConfig {
    versionCode 1      // Increment for each release
    versionName "1.0.0" // Semantic versioning
}
```

Edit `nyumba-frontend/capacitor.config.ts`:
```typescript
version: '1.0.0',
```

### 1.2 Build Production Web Assets
```bash
cd nyumba-frontend
npm run build
```

### 1.3 Update Capacitor Native Files
```bash
npx cap sync
```

### 1.4 Configure Backend URL
Update `capacitor.config.ts` with your production API:
```typescript
server: {
    url: 'https://your-production-backend.com',
    cleartext: false,
}
```

---

## Part 2: Android Release (Google Play Store)

### 2.1 Generate Release Key

If you haven't already, create a keystore file for signing:

```bash
cd nyumba-frontend/android/app

# Generate keystore (do this ONCE and keep it safe)
keytool -genkey -v -keystore nyumba-release-key.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias nyumba-app-key

# Enter password and answer the prompts
```

**Store the keystore file securely!** You'll need it for all future releases.

### 2.2 Configure Release Signing

Create/edit `nyumba-frontend/android/app/build.gradle`:

```gradle
android {
    // ... existing config ...
    
    signingConfigs {
        release {
            storeFile file('nyumba-release-key.keystore')
            storePassword 'YOUR_KEYSTORE_PASSWORD' // or read from environment
            keyAlias 'nyumba-app-key'
            keyPassword 'YOUR_KEY_PASSWORD'
        }
    }

    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

**Better Practice**: Use environment variables instead of hardcoding:
```bash
export KEYSTORE_PASSWORD='your_password'
export KEY_PASSWORD='your_password'
```

### 2.3 Build Release APK/AAB

```bash
cd nyumba-frontend/android

# Clean previous builds
./gradlew clean

# Build Android App Bundle (recommended for Play Store)
./gradlew bundleRelease

# APK location: android/app/build/outputs/bundle/release/app-release.aab
```

### 2.4 Prepare Google Play Store Listing

#### Create/Setup Google Play Console
1. Go to [Google Play Console](https://play.google.com/console)
2. Create new app > Choose "Nyumba" > Select category (Real Estate)
3. Accept agreements and pay $25 one-time fee

#### Fill App Information
- **Title**: Nyumba
- **Short Description**: Find and manage rental properties with ease
- **Full Description**: 
  ```
  Nyumba is a modern rental property marketplace connecting tenants and landlords.
  
  Features:
  • GPS-powered property discovery to find homes near you
  • Real-time notifications for messages and new listings
  • Direct messaging with landlords and tenants
  • Save your favorite listings for quick access
  • Interactive maps to view property locations
  • Camera integration for easy photo uploads
  • Browse hundreds of verified listings
  
  Find your perfect home or manage your properties efficiently with Nyumba.
  ```

#### App Screenshots (5-8 screenshots)
1. Home screen with property listings
2. Map view with nearby properties
3. Listing details with images
4. Messaging interface
5. Profile/saved listings
6. GPS location search

#### Graphics Assets
- **App Icon**: 512x512 PNG (rounded corners)
- **Feature Graphic**: 1024x500 PNG
- **Screenshots**: 1080x1920 PNG (phone)

#### Content Rating Questionnaire
- Fill out content rating form (click "Set up a content rating")
- Answer questions about app content
- Receive content rating (usually unrated for rental marketplace)

#### Privacy Policy
- Required URL: `https://yourwebsite.com/privacy-policy`
- Create/update your privacy policy
- Accept and confirm

#### Pricing & Distribution
- **Pricing**: Free
- **Countries**: Select all or your target markets
- **Content Rating**: Unrated
- **Target Audience**: Teens and Adults

### 2.5 Upload Android Release

1. Go to "Testing" > "Internal Testing" > "Releases"
2. Click "Create new release"
3. Upload `app-release.aab` from `android/app/build/outputs/bundle/release/`
4. Add release notes: "v1.0.0 - Initial release"
5. Review and confirm

### 2.6 Roll Out Release

1. Test in Internal Testing first
2. Move to "Closed Testing" with beta testers
3. After testing, promote to "Production"
4. Set rollout to 5% → 25% → 50% → 100% (monitor for crashes)

---

## Part 3: iOS Release (Apple App Store)

### 3.1 Generate iOS App

```bash
cd nyumba-frontend
npx cap add ios
npx cap open ios
```

This opens Xcode automatically.

### 3.2 Configure Signing in Xcode

1. **Open Xcode** with iOS project
2. Select "Nyumba" project in sidebar
3. Select "Nyumba" target
4. Go to "Signing & Capabilities" tab
5. **Team**: Select your Apple Developer account
6. **Bundle Identifier**: `com.nyumba.app` (should auto-fill)

### 3.3 Create App Store Listing

#### In App Store Connect
1. Go to [App Store Connect](https://appstoreconnect.apple.com/)
2. Click "My Apps" > "New App"
3. Select "iOS"
4. **Platform**: iOS
5. **Name**: Nyumba
6. **Bundle ID**: com.nyumba.app
7. **SKU**: nyumba-rental-app-001
8. **User Access**: Select access level

#### Fill App Information
- **Category**: Real Estate or Lifestyle
- **Subtitle**: "Find & Manage Rental Properties"
- **Description**:
  ```
  Nyumba is your go-to mobile app for finding and managing rental properties.
  
  Find your perfect home or manage multiple properties with:
  • Location-based search to find properties near you
  • Real-time notifications for messages and new listings
  • Direct messaging with landlords and tenants
  • Save favorite listings for quick access
  • Interactive maps showing property locations
  • Photo uploads directly from your camera
  • Detailed property information and reviews
  
  Available now in Kenya and expanding across Africa.
  ```

- **Keywords**: rental, property, homes, apartments, landlord, tenant, real estate, Kenya
- **Support URL**: `https://yourwebsite.com/support`
- **Privacy Policy URL**: `https://yourwebsite.com/privacy-policy`

#### App Store Pricing
- **Price Tier**: Free
- **App Availability**: Select countries

#### Build & Version
1. In Xcode, Product > Scheme > Edit Scheme
2. Set to "Release"
3. Build: Product > Build for > Generic iOS Device
4. Open Organizer: Window > Organizer > Archives
5. Select your build > Validate App > Submit

### 3.4 TestFlight (Beta Testing)

1. In App Store Connect, go to "TestFlight" tab
2. Add Internal Testers (Apple Developer account holders)
3. Add External Testers (up to 10,000 testers)
4. Send invitation links
5. Collect feedback before production release

### 3.5 Submit to App Store

1. Go to "App Store" tab > "Version Release"
2. Fill all required information
3. Click "Add for Review"
4. Apple reviews (typically 24-48 hours)
5. Upon approval, set release date or "Release This Version Immediately"

---

## Part 4: Prepare for GitHub Push

### 4.1 Update Version Numbers

```bash
# Update package.json versions
cd /path/to/nyumba-app
```

Edit `nyumba-frontend/package.json`:
```json
{
  "version": "1.0.0"
}
```

Edit `nyumba-backend/package.json`:
```json
{
  "version": "1.0.0"
}
```

### 4.2 Create Release Notes

Create `RELEASE_NOTES.md`:
```markdown
# Nyumba v1.0.0 - Initial Release

## Features
- GPS-powered property discovery
- Real-time messaging
- Save favorite listings
- Interactive property maps
- Camera integration for photos
- User reviews and ratings

## Improvements
- Optimized performance
- Enhanced UI/UX
- Improved error handling

## Bug Fixes
- Fixed location permission handling
- Improved notification delivery

## Known Issues
- Offline browsing requires service worker implementation
- Biometric login coming in v1.1

## Downloads
- [Google Play Store](https://play.google.com/store/apps/details?id=com.nyumba.app)
- [Apple App Store](https://apps.apple.com/app/nyumba/id123456789)
```

### 4.3 Create .gitignore Updates

Make sure `nyumba-frontend/.gitignore` includes:
```
# Build outputs
dist/
build/
android/app/build/
node_modules/

# IDE
.vscode/
.idea/
*.swp
*.swo

# Sensitive files
*.keystore
.env
.env.local

# OS
.DS_Store
Thumbs.db
```

### 4.4 Commit All Changes

```bash
cd /home/maliseni/Documents/Projects/nyumba-app

# Add all changes
git add .

# Create detailed commit message
git commit -m "Release v1.0.0: Initial app release with core features

- Add geolocation-based property discovery
- Implement real-time messaging between users
- Add favorite listings/save feature
- Integrate interactive property maps
- Add camera support for property photos
- Implement push notifications
- Add user review and rating system
- Update mobile app marketing pages
- Configure Capacitor for production
- Prepare app store listings"

# Create a git tag for the release
git tag -a v1.0.0 -m "Release version 1.0.0 - Initial production release"
```

### 4.5 Push to GitHub

```bash
# Push all commits
git push origin main

# Push tags
git push origin v1.0.0

# Or push all tags
git push origin --tags
```

---

## Part 5: Post-Release Monitoring

### Monitor Crashes & Issues
- **Android**: Google Play Console > "Crashes and ANRs"
- **iOS**: App Store Connect > "Activity" > "Crash logs"

### Track Ratings & Reviews
- Monitor app store reviews
- Respond to user feedback
- Address bugs in hotfix releases

### Analytics Setup
- Implement Google Analytics 4 in web version
- Track user behavior and feature usage
- Monitor performance metrics

### Version Updates
- Plan v1.1 features based on user feedback
- Increment `versionCode` (Android) and version (iOS)
- Follow semantic versioning (MAJOR.MINOR.PATCH)

---

## Troubleshooting

### Android Build Issues
```bash
# Clean build
./gradlew clean

# Check for missing SDK
./gradlew --version

# Update Gradle
./gradlew wrapper --gradle-version 8.1
```

### iOS Signing Issues
1. Ensure Team ID is set in Xcode
2. Check Certificate in Xcode > Preferences > Accounts
3. Revoke old certificates if needed in Apple Developer

### Store Review Rejection
Common reasons:
- **Crashes**: Fix bugs, test thoroughly
- **Privacy Policy**: Must be accessible and comprehensive
- **Permissions**: Only request necessary permissions
- **Content**: Follow app store guidelines

---

## Important Notes

1. **Keep Keystore Safe**: Store your Android keystore file in a secure location
2. **Backup Certificates**: Download iOS certificates and keep backups
3. **Version Control**: Always increment version before releasing
4. **Testing**: Thoroughly test on real devices before release
5. **Documentation**: Keep app store listings updated with latest features

## Next Steps

1. ✅ Complete this release guide
2. Prepare app store screenshots and graphics
3. Set up Google Play Developer Account
4. Set up Apple Developer Account
5. Follow sections 2-5 above for submission
6. Monitor for approval and feedback
7. Plan v1.1 with user feedback

---

## Support

For issues or questions:
- Check app store review guidelines
- Review Capacitor documentation
- Refer to Android/iOS developer docs
- Contact support team

**Last Updated**: December 13, 2025
**App Version**: 1.0.0
**Nyumba Team**
