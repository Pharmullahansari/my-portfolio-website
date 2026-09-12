const express = require('express');
const router = express.Router();
const { submitContact, getHealth } = require('../controllers/contactController');
const { contactValidationRules, validateContactRequest } = require('../middlewares/validator');
const { contactRateLimiter } = require('../middlewares/rateLimiter');

// Public Health Check Endpoint
router.get('/health', getHealth);

// Contact Form Submission Endpoint
router.post(
  '/contact',
  contactRateLimiter,
  contactValidationRules,
  validateContactRequest,
  submitContact
);

module.exports = router;
