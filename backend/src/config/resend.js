const { Resend } = require('resend');
const config = require('./env');

let resendInstance = null;

if (config.resendApiKey && config.resendApiKey !== 're_placeholder_replace_with_your_key') {
  resendInstance = new Resend(config.resendApiKey);
} else {
  console.warn('[Resend] Warning: RESEND_API_KEY is not configured or using placeholder. Email sending will be simulated in development.');
}

const getResendClient = () => {
  if (!resendInstance && config.resendApiKey && config.resendApiKey !== 're_placeholder_replace_with_your_key') {
    resendInstance = new Resend(config.resendApiKey);
  }
  return resendInstance;
};

module.exports = {
  getResendClient,
};
