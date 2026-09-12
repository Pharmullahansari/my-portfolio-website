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

// Cross-Origin Resource Sharing (CORS) Configuration
const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl, or Postman)
    if (!origin) return callback(null, true);

    const allowedOrigins = config.frontendUrls;
    
    // Check exact match or localhost in dev mode
    const isAllowed = allowedOrigins.includes(origin) ||
      (!config.isProduction && (origin.includes('localhost') || origin.includes('127.0.0.1')));

    if (isAllowed) {
      return callback(null, true);
    } else {
      return callback(new Error(`CORS Error: Origin ${origin} not allowed by CORS policy.`));
    }
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: true,
  maxAge: 86400, // 24 hours
};

app.use(cors(corsOptions));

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
