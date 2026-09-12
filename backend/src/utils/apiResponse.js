/**
 * Standard API Success Response
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code (default 200)
 * @param {string} message - Human-readable success message
 * @param {Object} [data] - Optional payload data
 */
const successResponse = (res, statusCode = 200, message = 'Success', data = null) => {
  const responseBody = {
    success: true,
    message,
  };

  if (data !== null && data !== undefined) {
    responseBody.data = data;
  }

  return res.status(statusCode).json(responseBody);
};

/**
 * Standard API Error Response
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code (e.g. 400, 422, 500)
 * @param {string} message - Human-readable error message
 * @param {Array|Object} [errors] - Optional detailed validation error list
 */
const errorResponse = (res, statusCode = 500, message = 'An unexpected error occurred', errors = null) => {
  const responseBody = {
    success: false,
    message,
  };

  if (errors) {
    responseBody.errors = errors;
  }

  return res.status(statusCode).json(responseBody);
};

module.exports = {
  successResponse,
  errorResponse,
};
