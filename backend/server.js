const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const contactRoutes = require('./routes/contactRoutes');
const videoRoutes = require('./routes/videoRoutes');
const podcastRoutes = require('./routes/podcastRoutes');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);
const configuredOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
const allowedOrigins = new Set(configuredOrigins);
if (process.env.NODE_ENV !== 'production') {
    ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:3000']
        .forEach((origin) => allowedOrigins.add(origin));
}
const checkOrigin = (origin, callback) => {
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    return callback(new Error('Origin is not allowed by CORS'));
};
const io = new Server(server, {
    cors: { origin: checkOrigin, methods: ['GET', 'POST'], credentials: true }
});

io.on('connection', (socket) => {
    console.log('🟢 New client connected! Socket ID:', socket.id);

    socket.on('disconnect', () => {
        console.log('🔴 Client disconnected! Socket ID:', socket.id);
    });
});

app.use(cors({
    origin: checkOrigin,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-admin-key'],
    credentials: true
}));
app.use(express.json());

// Serve uploaded videos statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/contact', contactRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/podcasts', podcastRoutes);
app.use('/api/visitors', require('./routes/visitorRoutes'));

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
    try {
        if (!process.env.MONGO_URI) throw new Error('MONGO_URI is not configured');
        await connectDB();
        server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (error) {
        console.error('Startup failed:', error.message);
        process.exit(1);
    }
}
startServer();
