const config = require('../config/env');
const { errorResponse } = require('../utils/apiResponse');

/**
 * 404 Not Found Middleware
 */
const notFoundHandler = (req, res, next) => {
  return errorResponse(res, 404, `Resource not found: ${req.method} ${req.originalUrl}`);
};

/**
 * Global Error Handler Middleware
 */
const globalErrorHandler = (err, req, res, next) => {
  console.error('[Unhandled Error]', {
    message: err.message,
    stack: config.nodeEnv === 'development' ? err.stack : undefined,
    url: req.originalUrl,
    method: req.method,
    ip: req.ip,
  });

  // Handle specific known error types (CORS error, PayloadTooLarge, etc.)
  if (err.type === 'entity.too.large') {
    return errorResponse(res, 413, 'Payload too large. Please shorten your message.');
  }

  if (err.message && err.message.includes('CORS')) {
    return errorResponse(res, 403, 'Cross-Origin Request Blocked by CORS policy.');
  }

  const statusCode = err.statusCode || 500;
  const message = config.isProduction ? 'Internal server error. Please try again later.' : (err.message || 'Internal server error');

  return errorResponse(res, statusCode, message);
};

module.exports = {
  notFoundHandler,
  globalErrorHandler,
};
