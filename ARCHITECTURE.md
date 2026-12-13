# Architecture

## Overview

Nyumba is a two-part application:

- `nyumba-frontend` contains a React/Vite web client and the Capacitor Android project.
- `nyumba-backend` exposes a REST API and a Socket.IO server, persists domain data in MongoDB, and integrates with external services.

```mermaid
flowchart TD
    User[Tenant or landlord] --> Web[React web app]
    User --> Mobile[Android Capacitor app]
    Web -->|HTTP and JSON| API[Express REST API]
    Mobile -->|HTTP and JSON| API
    Web <-->|Real-time events| Socket[Socket.IO]
    Mobile <-->|Real-time events| Socket
    Socket --- API
    API --> Auth[JWT and Google OAuth]
    API --> Mongo[(MongoDB)]
    API --> Cloud[Cloudinary]
    API --> Firebase[Firebase Admin]
    API --> Mail[SMTP]
    API --> Geo[Geocoding provider]
```

## Runtime boundaries

### Frontend

The web application is initialized in `src/main.jsx` and routes are declared in `src/App.jsx`. Global authentication and Socket.IO connection state live in `src/context/AuthContext.jsx`; theme state is handled in `src/context/ThemeContext.jsx`.

- `src/pages/` contains route-level screens.
- `src/components/` contains reusable UI and integration components.
- `src/services/api.js` configures Axios and the backend base URL.
- `src/utils/` contains frontend-only helpers.
- `android/` is the generated/native Android host managed with Capacitor.

The frontend detects native Capacitor execution for geolocation, Google sign-in, camera, and push notifications. Browser fallbacks are used outside the native shell.

### Backend

`server.js` is the composition root. It:

1. Loads backend environment variables.
2. Validates required configuration.
3. Connects to MongoDB.
4. Initializes Firebase Admin when a service account is available.
5. Configures CORS and request parsing.
6. Mounts REST routes.
7. Initializes Socket.IO.
8. Starts scheduled maintenance jobs.

Express route modules delegate most behavior to controllers. Controllers use Mongoose models and utility/services modules for cross-cutting behavior.

## Data model

Primary domain entities include:

| Model | Responsibility |
|---|---|
| `User` | Identity, role, verification, subscriptions, points, referrals, saved listings |
| `Listing` | Property details, location, media, priority, analytics, ownership |
| `Conversation` | Participants and messaging state |
| `Message` | Individual conversation messages |
| `TenantPreference` | Tenant search and matching criteria |
| `Review` | Listing ratings and feedback |
| `Reward` | Redeemable rewards and dynamic point costs |
| `PointsHistory` | Auditable point transactions |
| `Payment` | Payment records and status |
| `Forum*` | Forum categories, posts, and replies |
| `Ad` | Advertising records |

Listings contain GeoJSON-style coordinates and should use MongoDB geospatial querying where proximity search is required.

## Authentication

The standard API flow is:

1. A user signs in by password or Google OAuth.
2. The backend returns a signed JWT.
3. The frontend stores the user/session locally.
4. Axios adds the JWT to protected requests.
5. `authMiddleware` validates the token and loads the user.

Role and verification guards are applied in middleware/routes where operations require a landlord, administrator, or verified landlord.

## Real-time messaging

The backend maintains an in-memory `userId -> socketId` map for direct event delivery. Socket.IO is used for online status and real-time messaging events. State that must survive restarts remains in MongoDB; only live connection routing is held in process memory.

Because a map in a Node process is not shared across multiple replicas, horizontal scaling requires a Socket.IO adapter backed by a shared store in a future deployment.

## External integrations

- **MongoDB:** Source of persistent application data.
- **Cloudinary:** Listing media and uploaded image/video storage.
- **Firebase Admin:** Android push notifications.
- **Google OAuth:** Browser and native user authentication.
- **SMTP:** Account and notification email.
- **Geocoder:** Address text converted to coordinates.
- **Payment provider:** Checkout and transaction handling.

## Scheduled work

A Node Cron job runs daily to identify accounts scheduled for deletion and remove associated listings, conversations, messages, and user records according to the deletion workflow.

## Security considerations

- Secrets must be supplied through environment variables or secret managers.
- Service-account JSON and `.env` files must not be committed.
- CORS origins should be explicitly configured for every production frontend origin.
- JWT signing secrets should be long, random values that differ across environments.
- Upload, file, and request limits should remain configured for the deployment's expected workload.
- Authorization must be checked for both route access and ownership-sensitive operations.

## Deployment topology

A typical deployment is:

- Vercel or another static host for `nyumba-frontend/dist`.
- A Node host for `nyumba-backend/server.js`.
- MongoDB Atlas for database storage.
- Cloudinary for media.
- Firebase for push notification delivery.

The frontend's `VITE_API_BASE_URL` must point to the backend origin, and `FRONTEND_URL` must match the public frontend origin for generated links and CORS.

## Future improvements

- Add automated unit and integration tests.
- Add CI for lint, build, backend checks, and dependency review.
- Move scheduled jobs to an explicit job worker.
- Add distributed Socket.IO state for multi-instance deployments.
- Introduce API documentation with OpenAPI.
- Add structured logging and health/readiness endpoints.
