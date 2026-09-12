const rateLimit = require('express-rate-limit');
const config = require('../config/env');
const { errorResponse } = require('../utils/apiResponse');

/**
 * Contact Form Rate Limiter
 * Default: 5 requests per 15 minutes per IP address
 */
const contactRateLimiter = rateLimit({
  windowMs: config.rateLimitWindowMinutes * 60 * 1000,
  max: config.rateLimitMaxRequests,
  standardHeaders: true, // Return standard RateLimit headers in response
  legacyHeaders: false, // Disable X-RateLimit-* headers
  handler: (req, res) => {
    return errorResponse(
      res,
      429,
      `Too many contact requests from this IP. Please try again after ${config.rateLimitWindowMinutes} minutes.`
    );
  },
  skip: (req) => {
    // Optionally skip rate limit in test environments if needed
    return process.env.NODE_ENV === 'test';
  },
});

/**
 * General API Rate Limiter
 * 100 requests per 15 minutes per IP
 */
const generalApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    return errorResponse(res, 429, 'Too many requests. Please slow down.');
  },
});

module.exports = {
  contactRateLimiter,
  generalApiLimiter,
};
