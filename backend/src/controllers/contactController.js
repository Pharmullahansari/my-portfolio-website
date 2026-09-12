const { processContactSubmission } = require('../services/contactService');
const { successResponse, errorResponse } = require('../utils/apiResponse');
const { countMessages } = require('../repositories/contactRepository');

/**
 * Controller for POST /api/contact
 */
const submitContact = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Extract client IP address (handles proxies like Render, Cloudflare, Vercel)
    const forwarded = req.headers['x-forwarded-for'];
    const ipAddress = forwarded ? forwarded.split(',')[0].trim() : (req.socket.remoteAddress || req.ip || '');
    const userAgent = req.headers['user-agent'] || '';

    // Process submission via business logic service
    await processContactSubmission({
      name,
      email,
      phone,
      subject,
      message,
      ipAddress,
      userAgent,
    });

    return successResponse(res, 200, 'Message sent successfully');
  } catch (error) {
    console.error('[ContactController Error]', error.message);
    return errorResponse(res, 500, 'Unable to send message');
  }
};

/**
 * Controller for GET /api/health
 */
const getHealth = async (req, res) => {
  let dbStatus = 'disconnected';
  let messageCount = 0;

  try {
    messageCount = await countMessages();
    dbStatus = 'connected';
  } catch (err) {
    dbStatus = 'unreachable';
  }

  return res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    database: dbStatus,
    totalMessagesLogged: messageCount,
    uptime: process.uptime(),
  });
};

module.exports = {
  submitContact,
  getHealth,
};
