const app = require('./src/app');
const config = require('./src/config/env');
const { initializeDatabase, pool } = require('./src/config/db');

const PORT = config.port;

const startServer = async () => {
  console.log('----------------------------------------------------');
  console.log(' Starting Portfolio Contact API Service...');
  console.log(` Environment: ${config.nodeEnv}`);
  console.log(` Allowed Origins: ${config.frontendUrls.join(', ')}`);
  console.log('----------------------------------------------------');

  // Test and initialize database
  await initializeDatabase();

  const server = app.listen(PORT, () => {
    console.log(`🚀 Server successfully listening on http://localhost:${PORT}`);
    console.log(`📊 Health check available at: http://localhost:${PORT}/api/health`);
    console.log(`📩 Contact endpoint available at: http://localhost:${PORT}/api/contact`);
  });

  // Graceful shutdown handling
  const shutdown = async (signal) => {
    console.log(`\n[${signal}] Received shutdown signal. Closing HTTP server and DB connections...`);
    server.close(async () => {
      console.log('HTTP server closed.');
      try {
        await pool.end();
        console.log('PostgreSQL pool drained successfully.');
      } catch (err) {
        console.error('Error closing PostgreSQL pool:', err.message);
      }
      process.exit(0);
    });

    // Force close after 10s if graceful shutdown hangs
    setTimeout(() => {
      console.error('Forcing server shutdown after timeout.');
      process.exit(1);
    }, 10000);
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
};

startServer().catch((err) => {
  console.error('Fatal error starting server:', err);
  process.exit(1);
});
