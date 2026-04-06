const app = require('./app');
const { pool } = require('./config/db');

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    // Verify DB connection on startup
    await pool.query('SELECT 1');
    console.log('[Server] ✅ Database connection verified');

    app.listen(PORT, () => {
      console.log(`[Server] 🚀 Running on http://localhost:${PORT}`);
      console.log(`[Server] 📊 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (err) {
    console.error('[Server] ❌ Failed to connect to database:', err.message);
    console.error('[Server] Make sure PostgreSQL is running and DATABASE_URL is set in .env');
    process.exit(1);
  }
}

start();
