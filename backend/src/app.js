const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const config = require('./config/env');
const contactRoutes = require('./routes/contactRoutes');
const { notFoundHandler, globalErrorHandler } = require('./middlewares/errorHandler');
const { generalApiLimiter } = require('./middlewares/rateLimiter');

const app = express();

// Enable trust proxy (essential for correct IP detection behind Cloudflare, Vercel, Render)
app.set('trust proxy', 1);

// Security Headers
app.use(helmet());

// Robust Cross-Origin Resource Sharing (CORS) Configuration
const corsOptions = {
  origin: (origin, callback) => {
    // 1. Allow requests with no origin (like mobile apps, curl, Postman, server-to-server)
    if (!origin) return callback(null, true);

    const allowedOrigins = config.frontendUrls;

    // 2. Allow if wildcard '*' is configured in FRONTEND_URL
    if (allowedOrigins.includes('*') || process.env.FRONTEND_URL === '*') {
      return callback(null, true);
    }

    // 3. Allow all Vercel deployments (preview & production URLs)
    if (origin.endsWith('.vercel.app') || origin.includes('vercel.app')) {
      return callback(null, true);
    }

    // 4. Allow localhost during development
    if (origin.includes('localhost') || origin.includes('127.0.0.1')) {
      return callback(null, true);
    }

    // 5. Check exact match from allowed list (e.g. custom domains)
    const isAllowed = allowedOrigins.some((allowed) => {
      return allowed.replace(/\/$/, '') === origin.replace(/\/$/, '');
    });

    if (isAllowed) {
      return callback(null, true);
    }

    console.warn(`[CORS Blocked] Origin not allowed: ${origin}`);
    // Return false instead of throwing error so preflight can respond with standard headers
    return callback(null, false);
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: true,
  maxAge: 86400, // 24 hours
};

// Enable CORS for all routes and handle preflight requests
app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

// Body Parser with payload size limit
app.use(express.json({ limit: '50kb' }));
app.use(express.urlencoded({ extended: true, limit: '50kb' }));

// General rate limiter
app.use('/api/', generalApiLimiter);

// Root Welcome Route
app.get('/', (req, res) => {
  res.status(200).json({
    name: 'Portfolio Contact API',
    version: '1.0.0',
    status: 'online',
    documentation: 'Send POST requests to /api/contact',
  });
});

// Mount Contact API Routes
app.use('/api', contactRoutes);

// 404 Handler for undefined routes
app.use(notFoundHandler);

// Global Error Handler
app.use(globalErrorHandler);

module.exports = app;
