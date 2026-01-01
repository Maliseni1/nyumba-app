# Nyumba App - AI Coding Agent Instructions

## Project Overview
Nyumba is a rental property marketplace platform built with a **Node.js/Express backend** and **React/Vite frontend**, connected via **MongoDB**, **Socket.io** for real-time messaging, and **Firebase** for push notifications.

## Architecture Overview

### Backend Stack (Node.js/Express)
- **Server**: `nyumba-backend/server.js` - Entry point with Express, Socket.io, CORS, and cron jobs
- **Database**: MongoDB via Mongoose (connection in `config/db.js`)
- **Authentication**: JWT tokens via `middleware/authMiddleware.js` - all protected routes use `protect` middleware
- **File Storage**: Cloudinary (images/videos via multer integration)
- **Real-time**: Socket.io connection map stored in `app.set('userSocketMap', userSocketMap)` for online user tracking
- **Scheduled Tasks**: node-cron for daily account deletion checks
- **Firebase Admin**: Push notifications (requires `config/serviceAccountKey.json`)

### Frontend Stack (React/Vite)
- **Framework**: React 18 with React Router v6 for routing
- **State Management**: React Context (AuthContext, ThemeContext) in `src/context/`
- **HTTP Client**: Axios with interceptors (defines `silentGetRoutes` to avoid loader flashing)
- **Real-time**: Socket.io client connection in AuthContext for messaging
- **Styling**: Tailwind CSS + PostCSS
- **Mobile**: Capacitor for Android/iOS builds with geolocation and push notification plugins
- **Maps**: Leaflet + react-leaflet for property location display

### Key Data Models
- **User**: Role-based (tenant/landlord), subscription system (landlord_pro/tenant_premium), points/referral system, FCM tokens for push notifications
- **Listing**: Property with location (2dsphere geo-index), amenities, video support, priority system (isPriority + priorityExpiresAt), analytics (views/inquiries/reviews)
- **Conversation & Message**: Real-time messaging via Socket.io
- **TenantPreference**: Auto-match listings to tenant criteria (price, bedrooms, amenities, location)
- **Reward**: Point-based reward system (dynamic costs stored in model, not hardcoded)
- **PointsHistory**: Transaction log for all point changes (earn/redeem)

## Critical Developer Workflows

### Running the Application
```bash
# Root directory: runs both backend and frontend concurrently
npm run dev

# Backend only (from root or nyumba-backend/)
npm run backend
# Or: cd nyumba-backend && npm run server (uses nodemon)

# Frontend only (from nyumba-frontend/)
npm run dev
```

### Environment Setup
Backend requires `.env` file in `nyumba-backend/` with:
- `MONGO_URI`, `JWT_SECRET`, `GOOGLE_CLIENT_ID`
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `SMTP_*` for email, `STRIPE_SECRET_KEY` for payments, `SOCKET_IO_URL` for frontend

Frontend requires `.env.local` in `nyumba-frontend/` with:
- `VITE_API_BASE_URL` (points to backend API)
- `VITE_GOOGLE_CLIENT_ID` for OAuth

### Deployment
- **Frontend**: Vercel (automatic from `nyumba-frontend/` root directory)
- **Backend**: Railway, Render, or Heroku (point root to `nyumba-backend/`)
- See `DEPLOYMENT.md` for detailed platform-specific instructions

## Project-Specific Patterns & Conventions

### Authentication & Authorization
1. **JWT Token Flow**: Login response includes token → stored in localStorage as `user` object
2. **API Interceptors**: Auto-attach token in all requests via `api.js` interceptor
3. **Role-Based Access**: Routes check `req.user.role`, `req.user.isAdmin`, `req.user.verificationStatus`
4. **Frontend Guards**: `PrivateRoute`, `AdminRoute`, `LandlordRoute`, `VerifiedLandlordRoute` components

### Points & Rewards System
- **Earning Points**: Static values defined in `POINTS_REASONS` object in `utils/pointsManager.js` (review: +10, complete profile: +5, referral: +25)
- **Redeeming Points**: Dynamic costs stored in Reward model (not hardcoded) - pass `overridePoints` parameter to `handlePointsTransaction()`
- **PointsHistory Model**: All transactions logged for audit trail with reason descriptions
- When adding new point-earning actions: add to `POINTS_REASONS` object in `pointsManager.js`
- Use `handlePointsTransaction(userId, reasonKey, entityId?, overridePoints?)` for all point operations

### Real-Time Messaging (Socket.io)
1. **Server Setup**: `io` instance available via `app.get('io')` in controllers
2. **User Mapping**: `userSocketMap` tracks online users (userId → socket.id) - updated on connect/disconnect
3. **Broadcasting**: Use `io.emit('event', data)` for all users or `io.to(socketId).emit()` for direct messages
4. **Frontend**: Socket connected in `AuthContext.jsx` when user authenticates, events emitted/received there

### Listing & Search
- **Geo-Indexing**: Listings use 2dsphere index on `location.coordinates` for proximity queries
- **Smart Matching**: `findAndNotifyMatches()` in listingController matches listings to tenant preferences (price, bedrooms, amenities, location)
- **Analytics Tracking**: `listing.analytics.views`, `inquiries`, `numReviews` - increment on view/message/review
- **Priority System**: `isPriority` + `priorityExpiresAt` date for featured listings (managed via rewards)

### File Upload & Storage
- **Multer Config**: `config/multer.js` with Cloudinary storage
- **Images**: Multiple images per listing, uploaded via multipart/form-data
- **Videos**: Single video URL field (`videoUrl`) stored as Cloudinary URL
- **Avatar**: User profile picture with default fallback URL

### Error Handling
- **Middleware**: Express async wrapper `express-async-handler` for try-catch in controllers
- **Custom Middleware**: `errorMiddleware.js` catches and formats errors globally
- **Frontend**: Errors wrapped with `toast()` notifications via react-toastify

### Loader Pattern
- **Silent Routes**: Some GET requests don't trigger page loader (listed in `api.js` `silentGetRoutes`)
- **Events**: Custom events `api-request-start` and `api-request-end` dispatched via interceptors
- **Frontend Components**: `GlobalLoader` and `PageLoader` components listen to these events

### Frontend Component Routing
- Routes defined in `App.jsx` - each major feature has a dedicated page component
- `src/pages/` contains page-level components, `src/components/` contains reusable UI components
- Protected routes use guard components (e.g., `<PrivateRoute><ChatPage /></PrivateRoute>`)

## Integration Points & External Dependencies

### Third-Party Services
- **Google OAuth**: `@react-oauth/google` frontend, `google-auth-library` backend validation
- **Cloudinary**: Image/video storage via multer integration
- **Firebase Admin SDK**: Server-side push notifications (requires private key)
- **Stripe**: Payment processing (backend handles webhook validation)
- **Nodemailer**: Email notifications (SMTP configuration required)
- **node-geocoder**: Location geocoding for addresses → coordinates

### Cross-Component Communication
- **HTTP**: RESTful API calls via axios (defined in `services/api.js`)
- **WebSocket**: Real-time messaging & online status via Socket.io in AuthContext
- **Context**: Global auth state & theme via React Context providers
- **Local Storage**: User token persistence and recovery on page reload

## File Organization Reference

| Path | Purpose |
|------|---------|
| `nyumba-backend/routes/` | Express route handlers (10 route files match 10 controllers) |
| `nyumba-backend/models/` | Mongoose schemas (User, Listing, Conversation, etc.) |
| `nyumba-backend/controllers/` | Business logic (one controller per feature) |
| `nyumba-backend/middleware/` | Auth, error handling, file upload, CSV parsing |
| `nyumba-backend/config/` | Database, Multer, Cloudinary, Firebase setup |
| `nyumba-backend/utils/` | Points manager, geocoding, email, token generation |
| `nyumba-frontend/src/pages/` | Page-level components (routed via App.jsx) |
| `nyumba-frontend/src/components/` | Reusable UI components (Navbar, ListingCard, etc.) |
| `nyumba-frontend/src/services/` | API calls and payment service |
| `nyumba-frontend/src/context/` | React Context for auth and theme |

## Capacitor Mobile Integration

### Architecture
- **Native Plugins**: Camera, Geolocation, Push Notifications via Capacitor
- **Android Config**: `capacitor.config.ts` sets appId, webDir, server URL
- **Dual Build**: Web (browser) and native (Android/iOS) share same codebase with feature detection
- **Google Auth Native**: Uses `@codetrix-studio/capacitor-google-auth` on native, `@react-oauth/google` on web

### Native Features Implemented
1. **Geolocation**: `Capacitor.isNativePlatform()` check in `HomePage.jsx` → uses native Geolocation API vs browser navigator.geolocation
2. **Camera**: Photo/video capture in `ListingFormPage.jsx` → `Camera.getPhoto()` returns native file paths
3. **Push Notifications**: `PushNotificationListener.jsx` → registers FCM token, handles foreground/background notifications
4. **Google Auth**: `GoogleLoginButton.jsx` → detects platform and routes to native `GoogleAuth.signIn()` or web `GoogleLogin` component

### Key Android Files
- `capacitor.config.ts`: Configures appId=`com.nyumba.app`, webDir=`dist`, Google Auth clientId
- `android/app/build.gradle`: Includes `google-services.json` for Firebase, Capacitor plugins
- `android/app/src/main/AndroidManifest.xml`: Declares permissions (CAMERA, LOCATION, INTERNET, storage)
- `android/app/src/main/java/com/nyumba/app/MainActivity.java`: Extends BridgeActivity (minimal setup)
- `android/app/src/main/res/values/strings.xml`: Defines `server_client_id` for Google Auth (must match capacitor.config.ts)

### Build & Run Native
```bash
# Build web assets
npm run build --prefix nyumba-frontend

# Sync to Android (updates android/app/src/main/assets/public/)
npx cap sync android

# Open in Android Studio and run
npx cap open android
```

**For comprehensive setup, debugging, and troubleshooting**: See `.github/CAPACITOR_SETUP.md`

### Common Capacitor Issues & Fixes

| Issue | Cause | Fix |
|-------|-------|-----|
| **Google Auth fails on native** | `server_client_id` mismatch in `strings.xml` vs `capacitor.config.ts` | Ensure both have same clientId: `130430606654-rnfbh5nn37089agcm1lhcq8hjpp9ucg3.apps.googleusercontent.com` |
| **Push notifications don't register** | `google-services.json` missing or `com.nyumba.app` package mismatch | Regenerate from Firebase Console with matching appId |
| **Camera/Geolocation permissions denied** | AndroidManifest.xml missing permissions or user denied at runtime | Check manifest has `CAMERA`, `ACCESS_FINE_LOCATION` permissions; use Capacitor APIs for runtime permission requests |
| **Native webPath undefined** | Forgot to call `await Camera.getPhoto()` - synchronous attempt | Use async/await on all Capacitor plugin calls; convert webPath to File via `fetchFile()` helper |
| **Socket.io connection fails on native** | capacitor.config.ts `server.url` doesn't match backend origin | For dev: set to `http://localhost:5000` + enable `cleartext: true`; for prod: use HTTPS URL |
| **Build fails after adding plugin** | Plugin not synced to native project | Run `npx cap sync` after `npm install` new Capacitor package |

## Common Debugging Tips

1. **CORS Issues**: Check whitelist in `server.js` - add new frontend URLs to both Express CORS and Socket.io origins. **Critical for mobile**: Include `capacitor://localhost` and `ionic://localhost`
2. **Mobile App Won't Load Content**: Verify backend CORS whitelist includes `https://nyumba-api.onrender.com`, `capacitor://localhost`, and `ionic://localhost`. Check `android/app/src/main/res/xml/network_security_config.xml` exists and is referenced in AndroidManifest.xml
3. **Auth Token Missing**: Verify `localStorage.getItem('user')` exists and token is valid JWT
4. **Socket Connection Fails**: Ensure `VITE_API_BASE_URL` is set and matches Socket.io server origin
5. **MongoDB Connection**: Check `MONGO_URI` format and network access in `.env`
6. **Firebase Notification Fails**: Verify `serviceAccountKey.json` exists in `config/` and has valid credentials
7. **File Upload Issues**: Check Cloudinary credentials and multer config in `config/multer.js`
8. **Android Build Issues**: Run `npx cap sync` after dependency changes; verify Android SDK version in `android/variables.gradle`
9. **Capacitor Plugin Crashes**: Check plugin versions match Capacitor core version (currently v7.4.4)
10. **Mobile Network Issues**: For production, backend must use HTTPS (not HTTP). For development with `localhost`, set `CAPACITOR_CLEARTEXT=true` in capacitor.config.ts
