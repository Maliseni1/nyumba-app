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
        // For production, use your deployed backend URL
        // For development, use localhost
        url: process.env.VITE_API_BASE_URL || 'https://nyumba-api.onrender.com',
        cleartext: false, // Only for production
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