# iOS App Build Guide

This guide provides instructions for building and releasing the Nyumba iOS app using Xcode and Apple's developer tools.

## Prerequisites

### System Requirements
- **macOS**: Monterey (12.0) or newer
- **Xcode**: 14.0 or newer
- **Apple Developer Account**: Required for distribution
- **CocoaPods**: For dependency management
- **Node.js**: 18+ and npm (for building the web assets)

### Development Setup

1. **Install Xcode**:
   ```bash
   # Via App Store or:
   xcode-select --install
   ```

2. **Install CocoaPods**:
   ```bash
   sudo gem install cocoapods
   ```

3. **Install Capacitor CLI**:
   ```bash
   npm install -g @capacitor/cli
   ```

## Building iOS App

### Step 1: Prepare Web Assets

```bash
cd nyumba-frontend
npm run build
```

### Step 2: Sync to iOS

```bash
npx cap sync ios
```

This command:
- Copies the built web assets to the iOS project
- Updates the Capacitor configuration
- Installs/updates Capacitor plugins

### Step 3: Open in Xcode

```bash
npx cap open ios
```

Or manually open:
```bash
open nyumba-frontend/ios/App/App.xcworkspace
```

### Step 4: Configure App Settings

In Xcode:

1. **Select Project**: Click on "App" in the left sidebar
2. **Select Target**: Choose "App" in targets
3. **Configure Signing**:
   - Go to Signing & Capabilities
   - Select your Team
   - Ensure Bundle Identifier matches: `com.nyumba.app`

4. **Set Version**:
   - General tab
   - Version: 1.1.0
   - Build: 1

5. **Configure Capabilities**:
   - Push Notifications (for Firebase)
   - Background Modes > Remote notifications
   - Camera (for photo uploads)
   - Location (for property discovery)

### Step 5: Build for Testing

```bash
# Run on simulator
cd nyumba-frontend/ios/App
xcodebuild -workspace App.xcworkspace \
  -scheme App \
  -configuration Debug \
  -sdk iphonesimulator \
  -derivedDataPath build
```

### Step 6: Build for Release/Distribution

```bash
# Create Archive
cd nyumba-frontend/ios/App
xcodebuild -workspace App.xcworkspace \
  -scheme App \
  -configuration Release \
  -archivePath build/Nyumba.xcarchive \
  archive
```

### Step 7: Export IPA

In Xcode:
1. Window > Organizer
2. Select the latest archive
3. Click "Distribute App"
4. Choose distribution method:
   - **TestFlight**: For beta testing
   - **App Store Connect**: For production release

Or via command line:

```bash
xcodebuild -exportArchive \
  -archivePath build/Nyumba.xcarchive \
  -exportOptionsPlist exportOptions.plist \
  -exportPath build/ipa
```

## Firebase Setup for iOS

### Add Google Services Configuration

1. **Download** `GoogleService-Info.plist` from Firebase Console
2. **Add to Xcode**:
   - Drag and drop into `ios/App` folder
   - Ensure it's added to target "App"

### Configure Push Notifications

In Xcode:
1. Signing & Capabilities > + Capability
2. Add "Push Notifications"
3. Add "Background Modes"
4. Enable "Remote notifications"

## TestFlight Beta Distribution

### Prerequisites
- Apple Developer Program membership ($99/year)
- App Review compliance

### Steps

1. **Create App Record** in App Store Connect
2. **Build & Archive** the app (see Step 6 above)
3. **Upload to TestFlight**:
   - In Organizer, select archive
   - Click "Distribute App"
   - Select "TestFlight"
   - Follow prompts

4. **Invite Testers**:
   - In App Store Connect > TestFlight
   - Add Internal testers (your team)
   - Add External testers (up to 10,000)
   - Share TestFlight link

5. **Submit for Review** (Optional):
   - Required before public beta release
   - Apple reviews within 24-48 hours

## Production Release to App Store

### Prerequisites
- TestFlight beta testing (recommended)
- App Store listing with screenshots and description
- Privacy Policy and Terms of Service
- Compliance with App Store Review Guidelines

### Steps

1. **Prepare App Store Listing**:
   - App Store Connect > App Information
   - Add descriptions, keywords, screenshots
   - Set pricing and availability

2. **Build & Archive** (see Step 6)

3. **Upload to App Store**:
   - In Organizer, select archive
   - Click "Distribute App"
   - Select "App Store"
   - Review and submit

4. **App Review**:
   - Apple reviews submission (typically 1-2 days)
   - Address any rejections
   - Re-submit if needed

5. **Release**:
   - Once approved, set release date
   - Can be automatic or manual

## Troubleshooting

### Build Issues

**Pod installation fails**:
```bash
rm -rf Pods Podfile.lock
pod install
```

**Xcode can't find Capacitor**:
```bash
npm install @capacitor/core @capacitor/ios
npx cap sync ios
```

**Code signing fails**:
- Check Team ID in Xcode
- Ensure provisioning profiles are up-to-date
- Reset derived data: `rm -rf ~/Library/Developer/Xcode/DerivedData`

### Firebase Issues

**Google Services not loading**:
- Verify `GoogleService-Info.plist` is in correct location
- Check Bundle Identifier matches Firebase config

**Push notifications not working**:
- Enable Push Notifications capability
- Configure APNs certificate in Apple Developer account
- Verify Firebase has APNs certificate uploaded

### Runtime Issues

**App crashes on launch**:
- Check device iOS version (minimum 14.0)
- Review Xcode console logs
- Verify all plugins are properly installed

**Location permission denied**:
- Add location usage descriptions to `Info.plist`
- Request permission at runtime
- Check iOS settings > Privacy > Location

## Version Management

Current version: **1.1.0** (iOS)

### Version Scheme
- MAJOR.MINOR.PATCH (semantic versioning)
- Increment before each release
- Update in Xcode and `capacitor.config.ts`

### Release Timeline
- v1.0.0: December 2025 (Android only)
- v1.1.0: Q1 2026 (iOS initial release)
- v1.2.0: Q2 2026 (iOS enhancements)

## Useful Commands

```bash
# List available simulators
xcrun simctl list devices

# Install app on simulator
xcrun simctl install booted build/App.app

# Run on simulator
xcrun simctl launch booted com.nyumba.app

# View simulator logs
log stream --predicate 'process == "Nyumba"' --level debug

# Check provisioning profiles
security find-identity -v -p codesigning

# Reset simulator
xcrun simctl erase all
```

## Resources

- [Capacitor iOS Documentation](https://capacitorjs.com/docs/ios)
- [App Store Connect Help](https://help.apple.com/app-store-connect/)
- [Xcode Documentation](https://developer.apple.com/documentation/xcode)
- [TestFlight Documentation](https://developer.apple.com/testflight/)

## Support

For issues specific to the Nyumba app:
- GitHub Issues: [Report a bug](https://github.com/Maliseni1/nyumba-app/issues)
- Email: support@nyumba.app

For Capacitor issues:
- [Capacitor Issues](https://github.com/ionic-team/capacitor/issues)
- [Capacitor Discussions](https://github.com/ionic-team/capacitor/discussions)

---

**Last Updated**: December 13, 2025  
**iOS Support**: iOS 14.0+  
**Next Release**: v1.1.0 (Q1 2026)
