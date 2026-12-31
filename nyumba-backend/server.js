const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const cron = require('node-cron');
const jwt = require('jsonwebtoken');
// --- 1. IMPORT FIREBASE ADMIN ---
const admin = require('firebase-admin');

// IMPORT MODELS
const User = require('./models/userModel');
const { Listing } = require('./models/listingModel');
const Conversation = require('./models/conversationModel');
const Message = require('./models/messageModel');

// Configure dotenv
dotenv.config({ path: path.join(__dirname, '.env') });

// --- 2. INITIALIZE FIREBASE ---
// FIREBASE_SERVICE_ACCOUNT holds the service account JSON, either raw or base64-encoded.
const firebaseCredentials = process.env.FIREBASE_SERVICE_ACCOUNT?.trim();
if (!firebaseCredentials) {
    console.warn('FIREBASE_SERVICE_ACCOUNT is not set. Push notifications are disabled.');
} else {
    try {
        const json = firebaseCredentials.startsWith('{')
            ? firebaseCredentials
            : Buffer.from(firebaseCredentials, 'base64').toString('utf8');
        admin.initializeApp({
            credential: admin.credential.cert(JSON.parse(json))
        });
        console.log('Firebase Admin SDK initialized successfully.');
    } catch (error) {
        // Don't log the error itself: JSON parse errors can quote part of the credential
        console.error('Failed to initialize Firebase Admin SDK: FIREBASE_SERVICE_ACCOUNT is not valid. Push notifications are disabled.');
    }
}
// --- END OF FIREBASE INIT ---

// --- Environment Variable Check (unchanged) ---
const requiredEnvVars = [
    'MONGO_URI',
    'JWT_SECRET',
    'GOOGLE_CLIENT_ID',
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET'
];
// ... (rest of env check is unchanged)
const isValidEnvVar = (value) => {
    return value && value.trim() !== '' && value !== 'undefined';
};
const missingVars = requiredEnvVars.filter(varName => !isValidEnvVar(process.env[varName]));
if (missingVars.length > 0) {
    console.error("FATAL ERROR: Missing required environment variables!");
    console.error("Please make sure your backend/.env file contains all of the following:");
    missingVars.forEach(varName => console.error(`- ${varName}`));
    process.exit(1);
}
// --- End Env Check ---

const userRoutes = require('./routes/userRoutes');
const listingRoutes = require('./routes/listingRoutes');
const messageRoutes = require('./routes/messageRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const adminRoutes = require('./routes/adminRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const rewardRoutes = require('./routes/rewardRoutes');
const forumRoutes = require('./routes/forumRoutes');
const adRoutes = require('./routes/adRoutes');

connectDB();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: [
            'http://localhost:5173',
            'http://localhost:5174',
            'http://localhost:5175',
            'http://localhost:5176',
            'http://localhost:3000',
            'https://nyumba.chizalabs.com',
            'https://nyumba-app.vercel.app',
            'https://nyumba-api.onrender.com',
            'capacitor://localhost',
            'ionic://localhost'
        ],
        methods: ["GET", "POST"],
        credentials: true
    },
    transports: ['websocket', 'polling']
});

// --- CORS Configuration (unchanged) ---
const whitelist = [
    'http://localhost:5173',
    'http://localhost:5174',
    'https://nyumba.chizalabs.com',
    'https://nyumba-app.vercel.app',
    'https://nyumba-app-git-master-maliseni1.vercel.app',
    'https://nyumba-api.onrender.com',
    'capacitor://localhost',
    'ionic://localhost',
    process.env.FRONTEND_URL
].filter(Boolean);
const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || whitelist.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            console.error('CORS Error: Origin not allowed:', origin);
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
};
app.options('*', cors(corsOptions));
app.use(cors(corsOptions));
// --- END OF CORS ---

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

const userSocketMap = {};
app.set('io', io);
app.set('userSocketMap', userSocketMap);

app.use('/api/users', userRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/rewards', rewardRoutes);
app.use('/api/forum', forumRoutes);
app.use('/api/ads', adRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Identify sockets by their verified JWT only, never by a client-supplied userId
io.use(async (socket, next) => {
    try {
        const decoded = jwt.verify(socket.handshake.auth?.token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select('isBanned');
        if (!user || user.isBanned) {
            return next(new Error('Not authorized'));
        }
        socket.data.userId = user._id.toString();
        next();
    } catch (error) {
        next(new Error('Not authorized'));
    }
});

io.on('connection', (socket) => {
    const { userId } = socket.data;
    userSocketMap[userId] = socket.id;
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on('disconnect', () => {
        delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap));
    });
});


// --- SCHEDULED JOB (unchanged) ---
console.log('Setting up daily job for account deletion...');
cron.schedule('0 0 * * *', async () => {
    // ... (cron job logic unchanged)
    console.log('RUNNING DAILY CRON JOB: Checking for accounts pending deletion...');
    try {
        const usersToDelete = await User.find({
            isScheduledForDeletion: true,
            deletionScheduledAt: { $lte: new Date() } 
        });

        if (usersToDelete.length === 0) {
            console.log('CRON JOB: No accounts are due for deletion.');
            return;
        }

        console.log(`CRON JOB: Found ${usersToDelete.length} user(s) for permanent deletion.`);

        for (const user of usersToDelete) {
            console.log(`CRON JOB: Deleting user ${user.email} (ID: ${user._id})`);
            await Listing.deleteMany({ owner: user._id });
            await Conversation.deleteMany({ participants: user._id });
            await Message.deleteMany({ sender: user._id });
            await User.updateMany(
                { savedListings: user._id },
                { $pull: { savedListings: user._id } }
            );
            await User.deleteOne({ _id: user._id });
            console.log(`CRON JOB: Successfully deleted user ${user.email}.`);
        }
    } catch (error) {
        console.error('CRON JOB ERROR: Failed during account deletion process:', error);
    }
});
// --- END OF SCHEDULED JOB ---


server.listen(PORT, () => {
    console.log(`Nyumba backend server is running successfully on port ${PORT}`);
});