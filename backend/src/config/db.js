const { Pool } = require('pg');
const config = require('./env');

// Determine SSL mode based on connection string or environment
const isCloudDatabase = config.databaseUrl.includes('neon.tech') ||
  config.databaseUrl.includes('supabase.co') ||
  config.databaseUrl.includes('render.com') ||
  config.databaseUrl.includes('sslmode=require') ||
  config.isProduction;

const pool = new Pool({
  connectionString: config.databaseUrl,
  ssl: isCloudDatabase ? { rejectUnauthorized: false } : false,
  max: 10, // Maximum connections in pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

// Pool error handling
pool.on('error', (err) => {
  console.error('[DB] Unexpected error on idle PostgreSQL client:', err.message);
});

/**
 * Execute parameterized SQL query
 */
const query = async (text, params) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    if (config.nodeEnv === 'development') {
      console.log('[DB Query]', { text, duration: `${duration}ms`, rows: res.rowCount });
    }
    return res;
  } catch (error) {
    console.error('[DB Query Error]', { text, error: error.message });
    throw error;
  }
};

/**
 * Test PostgreSQL connectivity and initialize table if needed
 */
const initializeDatabase = async () => {
  try {
    const client = await pool.connect();
    console.log('[DB] Successfully connected to PostgreSQL database');
    
    // Auto-create contact_messages table if not exists (frictionless setup)
    await client.query(`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(30),
        subject VARCHAR(200) NOT NULL,
        message TEXT NOT NULL,
        ip_address VARCHAR(45),
        user_agent TEXT,
        status VARCHAR(20) NOT NULL DEFAULT 'unread',
        created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      ALTER TABLE contact_messages ADD COLUMN IF NOT EXISTS phone VARCHAR(30);
      CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON contact_messages (created_at DESC);
    `);
    client.release();
    return true;
  } catch (err) {
    console.error('[DB] Failed to connect or initialize PostgreSQL:', err.message);
    console.warn('[DB] Please ensure PostgreSQL is running and DATABASE_URL in backend/.env is correct.');
    return false;
  }
};

module.exports = {
  pool,
  query,
  initializeDatabase,
};
