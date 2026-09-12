const { saveContactMessage } = require('../repositories/contactRepository');
const { sendContactNotificationEmail } = require('./emailService');
const { sanitizeContactPayload } = require('../utils/sanitizer');

/**
 * Handle new contact form submission
 * 1. Sanitize input
 * 2. Save record to PostgreSQL database
 * 3. Send email notification via Resend
 * 
 * @param {Object} contactData - { name, email, subject, message, ipAddress, userAgent }
 * @returns {Promise<Object>} Processed result with database record
 */
const processContactSubmission = async (contactData) => {
  // 1. Sanitize fields
  const sanitized = sanitizeContactPayload(contactData);
  const { name, email, phone, subject, message } = sanitized;
  const { ipAddress, userAgent } = contactData;

  // 2. Persist to PostgreSQL database (ensures we never lose visitor inquiries)
  let savedRecord = null;
  try {
    savedRecord = await saveContactMessage({
      name,
      email,
      phone,
      subject,
      message,
      ipAddress,
      userAgent,
    });
  } catch (dbError) {
    console.error('[ContactService] Database persistence error:', dbError.message);
    // If DB is temporarily unavailable, we still attempt to send the email notification
  }

  // 3. Dispatch Email via Resend
  let emailResult = null;
  try {
    emailResult = await sendContactNotificationEmail({
      name,
      email,
      phone,
      subject,
      message,
      submittedAt: savedRecord ? savedRecord.created_at : new Date(),
      ipAddress,
    });
  } catch (emailError) {
    console.error('[ContactService] Email delivery error:', emailError.message);
    // If both DB and email failed, we must throw an error
    if (!savedRecord) {
      throw new Error('Unable to process message at this time. Please try again later.');
    }
  }

  return {
    id: savedRecord ? savedRecord.id : null,
    name,
    email,
    phone,
    subject,
    emailSent: Boolean(emailResult),
  };
};

module.exports = {
  processContactSubmission,
};
