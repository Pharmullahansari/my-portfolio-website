const dotenv = require('dotenv');
const path = require('path');

// Load environment variables from backend/.env
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const config = {
  port: parseInt(process.env.PORT, 10) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  
  // Frontend URLs allowed by CORS (splits by comma and trims)
  frontendUrls: (process.env.FRONTEND_URL || 'http://localhost:5173,http://localhost:3000')
    .split(',')
    .map((url) => url.trim())
    .filter(Boolean),

  // Database URL
  databaseUrl: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/portfolio_db',

  // Resend API & Email
  resendApiKey: process.env.RESEND_API_KEY || '',
  contactEmail: process.env.CONTACT_EMAIL || 'pharmullahansari2076@gmail.com',
  fromEmail: process.env.FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',

  // Rate Limiting
  rateLimitWindowMinutes: parseInt(process.env.RATE_LIMIT_WINDOW_MINUTES, 10) || 15,
  rateLimitMaxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS, 10) || 5,
};

// Validate critical variables in production
if (config.isProduction) {
  const missing = [];
  if (!process.env.DATABASE_URL) missing.push('DATABASE_URL');
  if (!process.env.RESEND_API_KEY) missing.push('RESEND_API_KEY');
  if (!process.env.CONTACT_EMAIL) missing.push('CONTACT_EMAIL');

  if (missing.length > 0) {
    console.warn(`[WARNING] Missing critical production environment variables: ${missing.join(', ')}`);
  }
}

module.exports = config;
