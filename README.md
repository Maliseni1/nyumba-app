# Nyumba

**A modern rental marketplace that connects tenants with landlords across devices.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=0f172a)](https://react.dev)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com)

Nyumba provides property discovery, saved listings, reviews, tenant preferences, real-time messaging, rewards, payments, and a native Android experience in one platform.

## Highlights

- Search and filter rental listings, including map and geolocation-assisted discovery
- Create, edit, review, save, and prioritize property listings
- Communicate with landlords and tenants through Socket.IO
- Receive push notifications through Firebase Cloud Messaging
- Manage rewards, points, referrals, subscriptions, and payments
- Sign in with Google or email/password and protect features with role-based authorization
- Use the same React application in a browser or through Capacitor on Android

## System overview

```mermaid
flowchart LR
    A[React + Vite Web App] -->|REST / Axios| B[Express API]
    C[Capacitor Android App] -->|REST / Axios| B
    A <-->|Socket.IO| D[Real-time Server]
    C <-->|Socket.IO| D
    B --> E[(MongoDB)]
    B --> F[Cloudinary]
    B --> G[Firebase Admin]
    B --> H[SMTP Email]
    B --> I[Payment Provider]
    D --- B
```

| Layer | Technologies |
|---|---|
| Web | React 18, Vite, React Router, Tailwind CSS |
| Mobile | Capacitor 7, Android, Capacitor plugins |
| API | Node.js, Express, Socket.IO |
| Data | MongoDB, Mongoose |
| Authentication | JWT, Google OAuth |
| Integrations | Cloudinary, Firebase, Nodemailer, geocoding, Stripe/Base-compatible payment flows |
| Maps | Leaflet and geosearch |

For component boundaries and request flows, see [ARCHITECTURE.md](ARCHITECTURE.md).

## Repository layout

```text
nyumba-app/
├── nyumba-backend/          Express API, models, routes, and integrations
│   ├── config/              Database, Cloudinary, Multer, Firebase
│   ├── controllers/         Feature and domain logic
│   ├── middleware/          Authentication and upload/error handling
│   ├── models/              Mongoose schemas
│   ├── routes/              REST API route definitions
│   ├── services/            Reusable application services
│   └── utils/               Tokens, email, geocoding, and points
├── nyumba-frontend/         React/Vite web app and Android project
│   ├── src/components/      Reusable UI components
│   ├── src/context/         Authentication and theme state
│   ├── src/pages/           Routed application screens
│   └── android/             Capacitor Android project
├── DEPLOYMENT.md            Production deployment guide
├── .github/CAPACITOR_SETUP.md
└── .github/iOS_BUILD_GUIDE.md
```

## Prerequisites

- Node.js 18 or newer
- npm 9 or newer
- MongoDB Atlas or a local MongoDB instance
- Accounts/credentials for the integrations you enable:
  - Cloudinary
  - Google OAuth
  - Firebase Admin SDK
  - SMTP email provider
  - Location geocoder

## Quick start

### 1. Clone and install

```bash
git clone https://github.com/Maliseni1/nyumba-app.git
cd nyumba-app
npm install
npm install --prefix nyumba-backend
npm install --prefix nyumba-frontend
```

### 2. Configure the backend

Copy the example and replace placeholder values:

```bash
cp nyumba-backend/.env.example nyumba-backend/.env
```

Required by backend startup:

```env
MONGO_URI=mongodb://127.0.0.1:27017/nyumba
JWT_SECRET=replace-with-a-long-random-secret
GOOGLE_CLIENT_ID=your-google-oauth-client-id
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

The Firebase service account should be stored locally at:

```text
nyumba-backend/config/serviceAccountKey.json
```

Never commit this file or any real credentials.

### 3. Configure the frontend

```bash
cp nyumba-frontend/.env.example nyumba-frontend/.env.local
```

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=your-google-oauth-client-id
```

### 4. Run the system

```bash
npm run dev
```

This launches:

- Web app: <http://localhost:5173>
- API and Socket.IO: <http://localhost:5000>

To run one side separately:

```bash
npm run backend
npm run frontend
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Runs backend and frontend concurrently |
| `npm run backend` | Runs the backend with Nodemon |
| `npm run frontend` | Starts the Vite development server |
| `npm run build --prefix nyumba-frontend` | Creates a production web build |
| `npm run lint --prefix nyumba-frontend` | Runs frontend ESLint checks |
| `npm start --prefix nyumba-backend` | Starts the backend in production mode |

## Android development

```bash
npm run build --prefix nyumba-frontend
npx cap sync android --prefix nyumba-frontend
npx cap open android --prefix nyumba-frontend
```

Run Gradle or Android Studio using the project in `nyumba-frontend/android`. Complete plugin, signing, and notification setup is documented in [.github/CAPACITOR_SETUP.md](.github/CAPACITOR_SETUP.md).

## Environment reference

| Variable | Location | Purpose |
|---|---|---|
| `MONGO_URI` | Backend | MongoDB connection string |
| `JWT_SECRET` | Backend | Signs and verifies JWTs |
| `GOOGLE_CLIENT_ID` | Backend/Frontend | Google OAuth verification and login UI |
| `CLOUDINARY_*` | Backend | Image and video storage |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASSWORD` | Backend | SMTP notifications |
| `GEOCODER_PROVIDER`, `GEOCODER_API_KEY` | Backend | Address geocoding |
| `FRONTEND_URL` | Backend | Public web URL used in email links |
| `SUPPORT_EMAIL` | Backend | Support contact address |
| `PORT` | Backend | HTTP port, default `5000` |
| `VITE_API_BASE_URL` | Frontend | Backend origin used by REST and Socket.IO clients |
| `VITE_APP_ENV` | Frontend | Sets non-production behavior when it is not `production` |
| `VITE_RECIPIENT_WALLET_ADDRESS` | Frontend | Payment recipient wallet |

## API overview

The Express API is mounted under these route groups:

| Base path | Area |
|---|---|
| `/api/users` | Registration, login, profiles, referrals, account deletion |
| `/api/listings` | Listing CRUD, search, matching, analytics, priority |
| `/api/messages` | Conversations and messages |
| `/api/payments` | Payment creation and provider callbacks |
| `/api/admin` | Administration and moderation |
| `/api/reviews` | Listing reviews and ratings |
| `/api/rewards` | Rewards and point transactions |
| `/api/forum` | Forum categories, posts, and replies |
| `/api/ads` | Advertising records |

## Testing

There is currently no formal automated test suite configured at the repository root. Before submitting a change:

1. Run `npm run lint --prefix nyumba-frontend`
2. Build the frontend with `npm run build --prefix nyumba-frontend`
3. Start the backend and verify MongoDB and integrations connect
4. Exercise the affected web and, when relevant, Android flows

## Deployment

- Deploy the backend with a Node.js host and set the backend environment variables
- Deploy `nyumba-frontend` from Vercel or another static host
- Deploy Android through Android Studio and Google Play Console
- Configure CORS and OAuth authorized origins for every public frontend domain

See [DEPLOYMENT.md](DEPLOYMENT.md), [APP_RELEASE_GUIDE.md](APP_RELEASE_GUIDE.md), and [.github/iOS_BUILD_GUIDE.md](.github/iOS_BUILD_GUIDE.md).

## Documentation

- [Architecture](ARCHITECTURE.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)
- [Deployment](DEPLOYMENT.md)
- [Documentation index](DOCUMENTATION_INDEX.md)
- [Release notes](RELEASE_NOTES.md)
- [Capacitor setup](.github/CAPACITOR_SETUP.md)

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md), create a focused branch, keep changes scoped, and open a pull request with testing details.

## Security

Do not include credentials, private keys, tokens, or service-account JSON in issues or pull requests. Report vulnerabilities privately according to [SECURITY.md](SECURITY.md).

## License

Released under the [MIT License](LICENSE).

---

<p align="center">Built for simpler, more transparent rental experiences.</p>
