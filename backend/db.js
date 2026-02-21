const mysql = require('mysql2');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'svk@123',
  database: 'pro2',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// OPTIONAL test query (safe)
db.query('SELECT 1', (err) => {
  if (err) {
    console.error('DB connection failed:', err);
  } else {
    console.log('MySQL pool connected');
  }
});

module.exports = db;
