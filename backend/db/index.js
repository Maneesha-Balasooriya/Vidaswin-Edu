const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// --- ADD THIS PART ---
pool.connect((err, client, release) => {
  if (err) {
    return console.error('❌ Database connection error:', err.stack);
  }
  console.log('================== ✅ Successfully connected to database! ===================');
  release(); // release the client back to the pool
});
// --------------------

module.exports = {
  query: (text, params) => pool.query(text, params),
};