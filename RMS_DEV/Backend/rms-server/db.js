// db.js
const mysql = require("mysql2/promise");

const config = {
  host: "localhost",        // MySQL server (keep localhost for local)
  user: "rms_teja",         // your MySQL user
  password: "teja@123",     // your MySQL password
  database: "RMS",          // your DB name
  port: 3306                // default MySQL port
};

// Create a connection pool
const poolPromise = mysql.createPool(config);

poolPromise.getConnection()
  .then(conn => {
    console.log("✅ Connected to MySQL Server as", config.user);
    conn.release();
  })
  .catch(err => {
    console.error("❌ Database Connection Failed! Bad Config:", err);
  });

module.exports = { poolPromise };
