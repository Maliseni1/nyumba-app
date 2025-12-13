#!/usr/bin/env python3
"""
GitHub Release Creator for Nyumba App
Creates a release and uploads the APK to GitHub Releases
"""

import os
import subprocess
import json

def run_command(cmd, shell=True):
    """Run a shell command and return output"""
    result = subprocess.run(cmd, shell=shell, capture_output=True, text=True)
    return result.stdout.strip(), result.stderr.strip(), result.returncode

def main():
    repo = "Maliseni1/nyumba-app"
    tag = "v1.0.0"
    apk_file = "releases/nyumba-v1.0.0-android.apk"
    
    # Check if APK exists
    if not os.path.exists(apk_file):
        print(f"❌ APK file not found: {apk_file}")
        return False
    
    print(f"📦 APK file found: {apk_file} ({os.path.getsize(apk_file) / (1024*1024):.1f} MB)")
    print()
    print("ℹ️  To create a GitHub release, you need a Personal Access Token.")
    print("📋 Create one at: https://github.com/settings/tokens")
    print("   Required scopes: repo (all)")
    print()
    
    token = input("Enter your GitHub Personal Access Token (or press Enter to skip): ").strip()
    
    if not token:
        print("\n⚠️  Skipping release creation.")
        print("📌 Download URL will be: https://github.com/{}/releases/download/{}/{}".format(
            repo, tag, os.path.basename(apk_file)
        ))
        return True
    
    print("\n🚀 Creating release...")
    
    release_notes = """## Nyumba App v1.0.0 - Android Release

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

### Installation
Download the APK file below and install on your Android device (Android 8.0+).

**Note**: Enable "Unknown Sources" in your device settings to allow installation from outside the Play Store.

### What's Included
- Production-ready Android APK
- Complete property marketplace functionality
- Real-time messaging system
- Payment processing integration
- User authentication and profiles

### Known Limitations
- iOS app coming Q1 2026
- App Store listing coming later

For bug reports and feature requests, visit: https://github.com/Maliseni1/nyumba-app/issues"""
    
    # Create release using curl
    cmd = f"""curl -s -X POST \\
  -H "Authorization: token {token}" \\
  -H "Accept: application/vnd.github.v3+json" \\
  https://api.github.com/repos/{repo}/releases \\
  -d '{{"tag_name": "{tag}", "name": "Nyumba App v1.0.0 - Android Release", "body": {json.dumps(release_notes)}, "draft": false, "prerelease": false}}'"""
    
    output, error, code = run_command(cmd)
    
    try:
        response = json.loads(output)
        release_id = response.get('id')
        
        if not release_id:
            print(f"❌ Failed to create release")
            print(f"Response: {response}")
            if response.get('message'):
                print(f"Error: {response.get('message')}")
            return False
        
        print(f"✅ Release created with ID: {release_id}")
    except json.JSONDecodeError:
        print(f"❌ Invalid JSON response: {output}")
        return False
    
    # Upload APK
    print("\n📤 Uploading APK...")
    
    cmd = f"""curl -s -X POST \\
  -H "Authorization: token {token}" \\
  -H "Content-Type: application/vnd.android.package-archive" \\
  --data-binary @"{apk_file}" \\
  "https://uploads.github.com/repos/{repo}/releases/{release_id}/assets?name={os.path.basename(apk_file)}" """
    
    output, error, code = run_command(cmd)
    
    try:
        response = json.loads(output)
        asset_id = response.get('id')
        
        if not asset_id:
            print(f"❌ Failed to upload APK")
            print(f"Response: {response}")
            return False
        
        print(f"✅ APK uploaded successfully!")
    except json.JSONDecodeError:
        print(f"❌ Invalid JSON response: {output}")
        return False
    
    # Success!
    print("\n🎉 Release is live!")
    print(f"📌 Download URL: https://github.com/{repo}/releases/download/{tag}/{os.path.basename(apk_file)}")
    print(f"📄 Release page: https://github.com/{repo}/releases/tag/{tag}")
    
    return True

if __name__ == "__main__":
    success = main()
    exit(0 if success else 1)
