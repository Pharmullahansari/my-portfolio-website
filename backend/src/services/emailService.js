const { getResendClient } = require('../config/resend');
const config = require('../config/env');

/**
 * Generate a responsive, professional HTML email template
 */
const generateEmailHtml = ({ name, email, phone, subject, message, submittedAt, ipAddress }) => {
  // Format formatted timestamp
  const dateFormatted = new Date(submittedAt).toLocaleString('en-US', {
    dateStyle: 'full',
    timeStyle: 'long',
    timeZone: 'UTC',
  });

  // Escape HTML in user values for email rendering safety
  const escapeHtml = (str) => {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  };

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = phone ? escapeHtml(phone) : '';
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br/>');

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Contact Message</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #f1f5f9;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #334155;
      -webkit-font-smoothing: antialiased;
    }
    .wrapper {
      width: 100%;
      background-color: #f1f5f9;
      padding: 32px 16px;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
      border: 1px solid #e2e8f0;
    }
    .header {
      background: linear-gradient(135deg, #7c3aed 0%, #6366f1 100%);
      padding: 28px 32px;
      color: #ffffff;
    }
    .header h1 {
      margin: 0;
      font-size: 20px;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .header p {
      margin: 6px 0 0 0;
      font-size: 13px;
      opacity: 0.9;
    }
    .content {
      padding: 32px;
    }
    .info-grid {
      background-color: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 16px 20px;
      margin-bottom: 24px;
    }
    .info-row {
      display: table;
      width: 100%;
      padding: 6px 0;
    }
    .info-label {
      display: table-cell;
      width: 110px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      color: #64748b;
      letter-spacing: 0.05em;
    }
    .info-value {
      display: table-cell;
      font-size: 14px;
      color: #0f172a;
      font-weight: 500;
    }
    .info-value a {
      color: #7c3aed;
      text-decoration: none;
    }
    .message-section {
      margin-bottom: 28px;
    }
    .message-title {
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #64748b;
      margin: 0 0 10px 0;
    }
    .message-box {
      background-color: #ffffff;
      border: 1px solid #cbd5e1;
      border-left: 4px solid #7c3aed;
      border-radius: 6px;
      padding: 18px 20px;
      font-size: 14px;
      line-height: 1.6;
      color: #1e293b;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .btn-container {
      text-align: center;
      padding: 12px 0 20px 0;
    }
    .reply-btn {
      display: inline-block;
      background-color: #7c3aed;
      color: #ffffff !important;
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      padding: 12px 28px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(124, 58, 237, 0.3);
    }
    .footer {
      background-color: #f8fafc;
      border-top: 1px solid #e2e8f0;
      padding: 20px 32px;
      font-size: 12px;
      color: #94a3b8;
      text-align: center;
      line-height: 1.5;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="container">
      
      <!-- Header -->
      <div class="header">
        <h1>New Portfolio Inquiry</h1>
        <p>A new message has been submitted through your portfolio contact form.</p>
      </div>

      <!-- Main Content -->
      <div class="content">
        
        <!-- Visitor Details Box -->
        <div class="info-grid">
          <div class="info-row">
            <span class="info-label">From:</span>
            <span class="info-value"><strong>${safeName}</strong></span>
          </div>
          <div class="info-row">
            <span class="info-label">Email:</span>
            <span class="info-value"><a href="mailto:${safeEmail}">${safeEmail}</a></span>
          </div>
          ${safePhone ? `
          <div class="info-row">
            <span class="info-label">Phone:</span>
            <span class="info-value"><a href="tel:${safePhone}">${safePhone}</a></span>
          </div>
          ` : ''}
          <div class="info-row">
            <span class="info-label">Subject:</span>
            <span class="info-value">${safeSubject}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Submitted:</span>
            <span class="info-value">${dateFormatted}</span>
          </div>
          ${ipAddress ? `
          <div class="info-row">
            <span class="info-label">Sender IP:</span>
            <span class="info-value" style="font-family: monospace; font-size: 12px; color: #64748b;">${escapeHtml(ipAddress)}</span>
          </div>
          ` : ''}
        </div>

        <!-- Message Body -->
        <div class="message-section">
          <div class="message-title">Message Body</div>
          <div class="message-box">${safeMessage}</div>
        </div>

        <!-- Quick Reply CTA -->
        <div class="btn-container">
          <a href="mailto:${safeEmail}?subject=${encodeURIComponent('Re: ' + subject)}" class="reply-btn">
            Reply to ${safeName}
          </a>
        </div>

      </div>

      <!-- Footer -->
      <div class="footer">
        <p>This email was automatically generated by your Portfolio website backend.</p>
        <p>To reply directly to the sender, simply reply to this email or click the button above.</p>
      </div>

    </div>
  </div>
</body>
</html>
  `.trim();
};

/**
 * Generate plain-text fallback version of the email
 */
const generateEmailPlainText = ({ name, email, phone, subject, message, submittedAt, ipAddress }) => {
  return `
NEW PORTFOLIO INQUIRY
=========================================

Visitor Details:
- Name:      ${name}
- Email:     ${email}
${phone ? `- Phone:     ${phone}\n` : ''}- Subject:   ${subject}
- Submitted: ${new Date(submittedAt).toUTCString()}
${ipAddress ? `- Sender IP: ${ipAddress}` : ''}

Message:
-----------------------------------------
${message}
-----------------------------------------

To reply, send an email to: ${email}
=========================================
Sent from Portfolio Contact API
  `.trim();
};

/**
 * Send contact notification email via Resend
 * @param {Object} params - { name, email, phone, subject, message, submittedAt, ipAddress }
 * @returns {Promise<Object>} Resend response
 */
const sendContactNotificationEmail = async ({ name, email, phone, subject, message, submittedAt = new Date(), ipAddress = '' }) => {
  const resend = getResendClient();

  const emailSubject = `Portfolio Contact: ${subject} (from ${name})`;
  const htmlContent = generateEmailHtml({ name, email, phone, subject, message, submittedAt, ipAddress });
  const textContent = generateEmailPlainText({ name, email, phone, subject, message, submittedAt, ipAddress });

  if (!resend) {
    console.log('[Resend Simulation] No API key configured. Email payload logged below:');
    console.log({
      to: config.contactEmail,
      from: config.fromEmail,
      reply_to: email,
      subject: emailSubject,
      visitor: { name, email },
    });
    return { id: 'simulated_resend_id_' + Date.now(), simulated: true };
  }

  try {
    const response = await resend.emails.send({
      from: config.fromEmail,
      to: config.contactEmail,
      reply_to: email, // Direct reply to visitor
      subject: emailSubject,
      html: htmlContent,
      text: textContent,
    });

    if (response.error) {
      console.error('[Resend Error]', response.error);
      throw new Error(`Resend email delivery failed: ${response.error.message || 'Unknown error'}`);
    }

    console.log('[Resend Success] Email sent successfully. ID:', response.data?.id);
    return response.data;
  } catch (err) {
    console.error('[Resend Exception]', err.message);
    throw err;
  }
};

module.exports = {
  sendContactNotificationEmail,
};
