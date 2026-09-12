const { query } = require('../config/db');

/**
 * Save a new contact form message to PostgreSQL
 * @param {Object} data - { name, email, subject, message, ipAddress, userAgent }
 * @returns {Promise<Object>} Inserted database record
 */
const saveContactMessage = async ({ name, email, phone, subject, message, ipAddress, userAgent }) => {
  const sql = `
    INSERT INTO contact_messages (
      name,
      email,
      phone,
      subject,
      message,
      ip_address,
      user_agent,
      status
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, 'unread')
    RETURNING id, name, email, phone, subject, status, created_at;
  `;

  const values = [
    name,
    email,
    phone || null,
    subject,
    message,
    ipAddress || null,
    userAgent || null,
  ];

  try {
    const result = await query(sql, values);
    return result.rows[0];
  } catch (error) {
    console.error('[Repository] Error saving contact message to PostgreSQL:', error.message);
    throw error;
  }
};

/**
 * Count total messages (useful for health and admin analytics)
 */
const countMessages = async () => {
  const sql = 'SELECT COUNT(*) AS total FROM contact_messages;';
  const result = await query(sql);
  return parseInt(result.rows[0]?.total, 10) || 0;
};

module.exports = {
  saveContactMessage,
  countMessages,
};
