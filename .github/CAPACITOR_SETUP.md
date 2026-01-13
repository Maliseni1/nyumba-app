# Capacitor Setup & Troubleshooting Guide for Nyumba App

This guide provides comprehensive instructions for setting up and debugging Capacitor integration in the Nyumba app for Android/iOS native development.

## Prerequisites

Before building for Android/iOS, ensure you have:

```bash
# Node.js & npm (already installed)
node --version && npm --version

# Capacitor CLI (global)
npm install -g @capacitor/cli

# For Android development:
# - Android Studio (with SDK 31+)
# - Java Development Kit (JDK 11+)
# - Set ANDROID_HOME environment variable
```

## Initial Capacitor Setup

### 1. Install Capacitor Dependencies
From `nyumba-frontend/`:
```bash
npm install @capacitor/core @capacitor/cli @capacitor/camera @capacitor/geolocation @capacitor/push-notifications @codetrix-studio/capacitor-google-auth
```

### 2. Initialize Capacitor Project
```bash
npx cap init
# When prompted:
# - App name: Nyumba
# - App Package ID: com.nyumba.app
# - Web assets directory: dist
```

### 3. Add Android Platform
```bash
npx cap add android
# This creates the android/ folder
```

## Critical CORS & Network Configuration

### Backend CORS Setup (MUST DO)
The mobile app cannot load content without proper CORS configuration. Verify your backend `server.js` includes these mobile origins:

```javascript
const whitelist = [
    'https://nyumba-api.onrender.com',  // Your backend domain
    'capacitor://localhost',             // Capacitor protocol
    'ionic://localhost',                 // Ionic framework protocol
    // ... other domains
].filter(Boolean);

const io = new Server(server, {
    cors: {
        origin: [
            'https://nyumba-api.onrender.com',
            'capacitor://localhost',
            'ionic://localhost',
            // ... other origins
        ],
        credentials: true
    }
});
```

**If CORS is missing, all API requests from the mobile app will fail with "blocked by CORS policy" errors.**

### Android Network Security
The Android app requires a network security configuration file (`network_security_config.xml`). This file:
- Enforces HTTPS for production backend
- Allows localhost cleartext for development
- Rejects non-HTTPS traffic for security

See `nyumba-frontend/android/app/src/main/res/xml/network_security_config.xml`.

## Android Build Workflow

### Step 1: Build Web Assets
```bash
cd nyumba-frontend
npm run build
# Creates optimized build in nyumba-frontend/dist/
```

### Step 2: Sync to Android
```bash
# From nyumba-frontend/
npx cap sync android
# Updates native code and copies web assets to android/app/src/main/assets/public/
```

### Step 3: Open in Android Studio
```bash
npx cap open android
# Opens the Android project in Android Studio
```

### Step 4: Build & Run
In Android Studio:
1. Select "Build Variants" → Switch to "Release" for production
2. Run → Run 'app' (or use Shift+F10)
3. Select target emulator or physical device
4. Wait for APK to build and install (~2-5 minutes first time)

## Configuration Files & Their Purposes

### capacitor.config.ts (Frontend Root)
Controls how the native app behaves:

```typescript
const config: CapacitorConfig = {
    appId: 'com.nyumba.app',          // Must match AndroidManifest.xml
    appName: 'Nyumba',
    webDir: 'dist',                    // Built React app location
    
    server: {
        url: 'https://nyumba-app.vercel.app',  // For production
        cleartext: true                 // Allow http on dev
    },
    
    plugins: {
        GoogleAuth: {
            androidClientId: '130430606654-rnfbh5nn37089agcm1lhcq8hjpp9ucg3.apps.googleusercontent.com',
            scopes: ['profile', 'email']
        }
    }
};
```

**Critical**: The `androidClientId` must match `server_client_id` in `android/app/src/main/res/values/strings.xml`.

### android/app/build.gradle
Defines Android build settings and dependencies:

```groovy
android {
    namespace "com.nyumba.app"       // Must match capacitor.config.ts appId
    compileSdk rootProject.ext.compileSdkVersion
    defaultConfig {
        applicationId "com.nyumba.app"
        minSdkVersion rootProject.ext.minSdkVersion
        targetSdkVersion rootProject.ext.targetSdkVersion
    }
}

dependencies {
    implementation project(':capacitor-android')
    // Capacitor plugins are auto-added by capacitor.build.gradle
}
```

### android/app/src/main/AndroidManifest.xml
Declares app permissions and activities:

```xml
<manifest>
    <!-- Required for geolocation -->
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-feature android:name="android.hardware.location.gps" />
    
    <!-- Required for camera & media -->
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
    
    <!-- Required for networking -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    
    <application>
        <activity android:name=".MainActivity"
                  android:launchMode="singleTask"
                  android:theme="@style/AppTheme.NoActionBarLaunch">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
```

### android/app/src/main/res/values/strings.xml
Defines app strings and OAuth configuration:

```xml
<resources>
    <string name="app_name">Nyumba</string>
    <string name="server_client_id">130430606654-rnfbh5nn37089agcm1lhcq8hjpp9ucg3.apps.googleusercontent.com</string>
    <!-- This MUST match capacitor.config.ts androidClientId -->
</resources>
```

### android/app/google-services.json
Firebase configuration for push notifications:

```json
{
  "project_info": {
    "project_id": "nyumbaapp-a7858"
  },
  "client": [
    {
      "android_client_info": {
        "package_name": "com.nyumba.app"
      }
    }
  ]
}
```

**Critical**: The `package_name` must match `applicationId` in `build.gradle`.

### android/app/src/main/java/com/nyumba/app/MainActivity.java
Entry point for native Android app:

```java
package com.nyumba.app;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {}
```

This minimal class is sufficient; Capacitor handles all plugin bridging.

## Environment Configuration for Native

### Development Build
For testing on local machine:

```typescript
// capacitor.config.ts for development
server: {
    url: 'http://10.0.2.2:5000',  // Android emulator → localhost
    cleartext: true                // Allow http
}
```

For physical device:
```typescript
server: {
    url: 'http://192.168.x.x:5000',  // Your machine's local IP
    cleartext: true
}
```

### Production Build
```typescript
server: {
    url: 'https://nyumba-app.vercel.app',
    cleartext: false
}
```

After changing, run:
```bash
npm run build --prefix nyumba-frontend
npx cap sync android
```

## Debugging Native Issues

### 1. Geolocation Not Working

**Issue**: `Capacitor.Geolocation.getCurrentPosition()` returns null or error.

**Checks**:
- [ ] `AndroidManifest.xml` includes `ACCESS_FINE_LOCATION` permission
- [ ] Device/emulator has location services enabled
- [ ] App has location permission granted (check Settings → Apps → Nyumba → Permissions)
- [ ] GPS is available (especially important for emulator)

**Fix**:
```bash
# Grant permissions from adb
adb shell pm grant com.nyumba.app android.permission.ACCESS_FINE_LOCATION
adb shell pm grant com.nyumba.app android.permission.ACCESS_COARSE_LOCATION

# Enable location on emulator
adb shell settings put secure location_providers_allowed +gps
```

**Code Check** (in `HomePage.jsx`):
```jsx
const permissions = await Geolocation.requestPermissions();
if (permissions.location !== 'granted') {
    toast.error('Location permission required');
    return;
}
const position = await Geolocation.getCurrentPosition({
    enableHighAccuracy: true,
    timeout: 10000
});
```

### 2. Camera Permission Denied

**Issue**: `Camera.getPhoto()` fails with "permission" error.

**Checks**:
- [ ] `AndroidManifest.xml` includes `CAMERA` permission
- [ ] App has camera permission granted in Settings
- [ ] Device actually has a camera (emulator needs configuration)

**Fix for Emulator**:
In Android Studio → Extended Controls → Camera tab → Select "Emulated" and "Front-facing".

**Code Check** (in `ListingFormPage.jsx`):
```jsx
const photo = await Camera.getPhoto({
    quality: 90,
    allowEditing: true,
    resultType: CameraResultType.Uri,
    source: CameraSource.Camera
});

// Convert native path to File
const file = await fetchFile(photo.webPath);
```

### 3. Google Auth Not Working

**Issue**: Google Sign-In fails or returns null token.

**Checks**:
- [ ] `server_client_id` in `strings.xml` matches `androidClientId` in `capacitor.config.ts`
- [ ] Google Client ID is valid and has Android app configured in Google Cloud Console
- [ ] APK is signed with correct keystore for production

**Fix**:
1. Go to Google Cloud Console → APIs & Services → Credentials
2. Edit your OAuth 2.0 Client ID
3. Add Android app with package name `com.nyumba.app` and SHA-1 fingerprint
4. Get SHA-1 from Android Studio or:
   ```bash
   keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey
   ```

**Code Check** (in `GoogleLoginButton.jsx`):
```jsx
const isNative = Capacitor.isNativePlatform();

if (isNative) {
    const result = await GoogleAuth.signIn();
    // Send result.authentication.accessToken to backend
} else {
    // Web: use GoogleLogin component
}
```

### 4. Push Notifications Not Working

**Issue**: FCM token not registered or notifications not received.

**Checks**:
- [ ] `google-services.json` is present and valid
- [ ] Firebase project ID matches `google-services.json`
- [ ] App package name matches `package_name` in `google-services.json`
- [ ] Firebase Cloud Messaging is enabled in Firebase Console
- [ ] Backend has valid `serviceAccountKey.json`

**Fix**:
```bash
# Download fresh google-services.json from Firebase Console
# Place in android/app/

# Rebuild
npm run build --prefix nyumba-frontend
npx cap sync android
npx cap build android
```

**Code Check** (in `PushNotificationListener.jsx`):
```jsx
const registerNotifications = async () => {
    let permStatus = await PushNotifications.checkPermissions();
    
    if (permStatus.receive === 'prompt') {
        permStatus = await PushNotifications.requestPermissions();
    }
    
    if (permStatus.receive === 'granted') {
        await PushNotifications.register();
    }
};
```

### 5. Web Assets Not Updating

**Issue**: Changes to React app don't appear in native build.

**Cause**: Forgot to sync web assets.

**Fix**:
```bash
# 1. Rebuild web assets
npm run build --prefix nyumba-frontend

# 2. Sync to Android
npx cap sync android

# 3. Rebuild APK
npx cap build android
```

### 6. Plugin Version Mismatch

**Issue**: Build fails with "symbol not found" or undefined plugin errors.

**Cause**: Capacitor plugin versions don't match core version.

**Check**:
```bash
# List installed Capacitor packages
npm list | grep capacitor

# Current version in package.json: @capacitor/core: ^7.4.4
# All plugins should be @capacitor/xxx: ^7.4.4
```

**Fix**:
```bash
# Update all Capacitor packages to same version
npm install @capacitor/core@^7.4.4 @capacitor/camera@^7.0.2 @capacitor/geolocation@^7.1.5 @capacitor/push-notifications@^7.0.3

# Sync and rebuild
npx cap sync android
npx cap build android
```

## Socket.io Connection on Native

### Dev Setup (Localhost)
For Android emulator to reach your dev machine:

```typescript
// capacitor.config.ts
server: {
    url: 'http://10.0.2.2:5000',  // Special IP for emulator
    cleartext: true
}
```

For physical device, use your machine's local IP:
```typescript
server: {
    url: 'http://192.168.0.100:5000',  // Your actual IP
    cleartext: true
}
```

**Note**: Your backend must be running and accessible at that URL.

### Production Setup
```typescript
server: {
    url: 'https://your-backend.com:5000',
    cleartext: false
}
```

**Code Check** (in `AuthContext.jsx`):
```jsx
useEffect(() => {
    if (authUser) {
        const socketUrl = import.meta.env.VITE_API_BASE_URL;
        const socket = io(socketUrl, {
            query: { userId: authUser._id }
        });
        setSocket(socket);
    }
}, [authUser]);
```

## Release Build

### Create Signed APK for Play Store

```bash
# 1. Build Vite for production
npm run build --prefix nyumba-frontend

# 2. Sync assets
npx cap sync android

# 3. Open Android Studio
npx cap open android

# 4. In Android Studio:
# - Build → Generate Signed Bundle / APK
# - Select "APK" (for Play Store, use "Bundle")
# - Create or select keystore
# - Fill in signing details
# - Select "Release" build type
# - Finish

# APK will be created at android/app/release/app-release.apk
```

### Troubleshoot Release Build
- If signing fails: Check keystore password and alias are correct
- If keystore is lost: Create new one with `keytool`
- If Play Store rejects APK: Check min SDK version (currently 24)

## Useful Commands

```bash
# Sync without building
npx cap sync android

# Open Android project in Android Studio
npx cap open android

# Build APK without opening Studio (requires android CLI installed)
npx cap build android

# Copy assets without Java/Kotlin sync
npx cap copy android

# Completely remove and re-add platform
npx cap remove android
npx cap add android

# Check which plugins are installed
npx cap list

# Grant permissions on running emulator/device
adb shell pm grant com.nyumba.app android.permission.CAMERA
adb shell pm grant com.nyumba.app android.permission.ACCESS_FINE_LOCATION

# View native logs
adb logcat | grep "nyumba"
```

## Testing Checklist Before Release

- [ ] Geolocation works (test "Find Nearby" on HomePage)
- [ ] Camera captures photos and videos (test ListingFormPage)
- [ ] Google Sign-In works (test LoginPage)
- [ ] Push notifications receive on foreground and background
- [ ] Socket.io connects and real-time messages work
- [ ] All buttons/links work (responsive design on smaller screens)
- [ ] Back button works appropriately (not exits app unexpectedly)
- [ ] App handles network disconnection gracefully
- [ ] Deep links work (if implemented)
