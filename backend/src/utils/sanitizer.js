const xss = require('xss');

// Custom XSS filter options: strip all HTML tags for plain text contact fields
const xssOptions = {
  whiteList: {}, // No HTML tags permitted
  stripIgnoreTag: true,
  stripIgnoreTagBody: ['script', 'style', 'xml', 'iframe'],
};

const xssFilter = new xss.FilterXSS(xssOptions);

/**
 * Sanitize string: trim whitespace, strip HTML tags, and remove control characters
 * @param {string} input - Raw user input string
 * @returns {string} - Clean sanitized string
 */
const sanitizeText = (input) => {
  if (typeof input !== 'string') return '';
  
  // 1. Remove dangerous zero-width and control characters
  let clean = input.replace(/[\u0000-\u0008\u000B-\u000C\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/g, '');
  
  // 2. Strip XSS payloads / HTML tags
  clean = xssFilter.process(clean);
  
  // 3. Trim leading and trailing whitespace
  return clean.trim();
};

/**
 * Sanitize all contact form fields in a payload
 * @param {Object} payload - { name, email, subject, message }
 * @returns {Object} sanitized payload
 */
const sanitizeContactPayload = (payload) => {
  return {
    name: sanitizeText(payload.name || ''),
    email: sanitizeText(payload.email || '').toLowerCase(),
    phone: sanitizeText(payload.phone || ''),
    subject: sanitizeText(payload.subject || ''),
    message: sanitizeText(payload.message || ''),
  };
};

module.exports = {
  sanitizeText,
  sanitizeContactPayload,
};
