const { Pool } = require('pg');
require('dotenv').config();

// Agar DATABASE_URL .env faylida yoqilgan (izohsiz) bo'lsa, o'shani ishlatamiz.
// Aks holda quyidagi DB_HOST/DB_USER/... qatorlaridan foydalanamiz.
const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
    })
  : new Pool({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
    });

pool.on('connect', () => {
  console.log('✅ PostgreSQL bazasiga ulanildi');
});

pool.on('error', (err) => {
  console.error('❌ PostgreSQL xatosi:', err.message);
});

module.exports = pool;
