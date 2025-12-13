import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
    appId: 'com.nyumba.app',
    appName: 'Nyumba',
    webDir: 'dist',
    version: '1.0.0',
    ios: {
        contentInset: 'automatic',
    },
    server: {
        // For native app, use the production backend URL
        url: 'https://nyumba-api.onrender.com',
        cleartext: false,
        androidScheme: 'https'
    },
    
    // --- GOOGLE AUTH & PUSH NOTIFICATIONS CONFIG ---
    plugins: {
        GoogleAuth: {
            // Must match Firebase Google OAuth Client ID for Android
            androidClientId: '130430606654-rnfbh5nn37089agcm1lhcq8hjpp9ucg3.apps.googleusercontent.com',
            scopes: ['profile', 'email']
        },
        PushNotifications: {
            presentationOptions: ['badge', 'sound', 'alert'],
        }
    }
    // --- END OF PLUGIN CONFIG ---
};

export default config;