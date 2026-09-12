const { Pool, Client } = require('pg');
const config = require('./env');

// Parse database details from connection string
const isCloudDatabase = config.databaseUrl.includes('neon.tech') ||
  config.databaseUrl.includes('supabase.co') ||
  config.databaseUrl.includes('render.com') ||
  config.databaseUrl.includes('sslmode=require') ||
  config.isProduction;

/**
 * Helper to ensure target database (e.g. portfolio_db) exists on local PostgreSQL
 */
const ensureDatabaseExists = async () => {
  if (isCloudDatabase) return; // Cloud DBs like Neon create databases via dashboard

  try {
    const url = new URL(config.databaseUrl);
    const targetDbName = url.pathname.replace(/^\//, '') || 'portfolio_db';

    // If already using default postgres, no creation needed
    if (targetDbName === 'postgres') return;

    // Connect to default 'postgres' database to check/create target database
    const adminUrl = new URL(config.databaseUrl);
    adminUrl.pathname = '/postgres';

    const adminClient = new Client({
      connectionString: adminUrl.toString(),
      ssl: false,
    });

    await adminClient.connect();
    
    // Check if target database exists
    const checkRes = await adminClient.query(
      'SELECT 1 FROM pg_database WHERE datname = $1;',
      [targetDbName]
    );

    if (checkRes.rowCount === 0) {
      console.log(`[DB] Database "${targetDbName}" does not exist. Auto-creating database "${targetDbName}"...`);
      // Escape database name safely
      await adminClient.query(`CREATE DATABASE "${targetDbName}";`);
      console.log(`[DB] Database "${targetDbName}" created successfully!`);
    }

    await adminClient.end();
  } catch (err) {
    // Ignore error if already exists or permission issues, pool will handle connection
    if (config.nodeEnv === 'development') {
      console.log('[DB Auto-Create Notice]', err.message);
    }
  }
};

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
  try {
    const res = await pool.query(text, params);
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
    // 1. Ensure portfolio_db exists
    await ensureDatabaseExists();

    // 2. Connect to portfolio_db
    const client = await pool.connect();
    console.log('[DB] Successfully connected to PostgreSQL database');
    
    // 3. Auto-create contact_messages table if not exists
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
