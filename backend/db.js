const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root123",   // your real password
  database: "complaint_system"  // 🔴 THIS MUST MATCH WORKBENCH
});

db.connect((err) => {
  if (err) {
    console.error("DB Connection Error:", err);
  } else {
    console.log("MySQL connected to complaint_system");
  }
});

module.exports = db;
