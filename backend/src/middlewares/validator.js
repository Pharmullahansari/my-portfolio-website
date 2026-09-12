const { body, validationResult } = require('express-validator');
const { errorResponse } = require('../utils/apiResponse');

/**
 * Validation rules for POST /api/contact
 */
const contactValidationRules = [
  // 1. Bot Honeypot field (hidden in UI)
  body('_gotcha')
    .optional()
    .custom((value) => {
      if (value && value.trim().length > 0) {
        throw new Error('Spam detected');
      }
      return true;
    }),

  // 2. Name validation
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),

  // 3. Email validation
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail({ gmail_remove_dots: false }),

  // 4. Phone validation (Optional)
  body('phone')
    .optional({ checkFalsy: true })
    .trim()
    .matches(/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,20}$/)
    .withMessage('Please enter a valid phone number (e.g. +91 9876543210)'),

  // 5. Subject validation
  body('subject')
    .trim()
    .notEmpty().withMessage('Subject is required')
    .isLength({ min: 2, max: 200 }).withMessage('Subject must be between 2 and 200 characters'),

  // 5. Message validation
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ min: 10, max: 5000 }).withMessage('Message must be at least 10 characters and less than 5000 characters'),
];

/**
 * Middleware to check validation results
 */
const validateContactRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // If spam honeypot triggered, return generic success or 400 without revealing honeypot
    const hasSpam = errors.array().some((e) => e.msg === 'Spam detected');
    if (hasSpam) {
      // Silently discard bot submission
      return res.status(200).json({
        success: true,
        message: 'Message sent successfully',
      });
    }

    const formattedErrors = errors.array().map((err) => ({
      field: err.path || err.param,
      message: err.msg,
    }));

    return errorResponse(res, 422, 'Validation failed. Please check the provided fields.', formattedErrors);
  }

  next();
};

module.exports = {
  contactValidationRules,
  validateContactRequest,
};
