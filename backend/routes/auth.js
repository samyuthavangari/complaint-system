const express = require("express");
const router = express.Router();
const db = require("../db");

// Get user by ID
router.get("/user/:id", (req, res) => {
  const userId = req.params.id;

  db.query(
    "SELECT id, name, email, role, created_at FROM users WHERE id=?",
    [userId],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result[0]);
    }
  );
});

// Update user name
router.post("/update-profile", (req, res) => {
  const { userId, name } = req.body;

  db.query(
    "UPDATE users SET name=? WHERE id=?",
    [name, userId],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Profile updated successfully" });
    }
  );
});

router.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  const sql = `
    INSERT INTO users (name, email, password)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [name, email, password], (err, result) => {
    if (err) {
      console.error("REGISTER ERROR:", err);
      console.log("Registering:", name, email);

      if (err.code === "ER_DUP_ENTRY") {
        return res.json({ message: "Email already registered" });
      }

      return res.json({ message: "Registration failed" });
    }

    res.json({ message: "User registered successfully" });
  });
});


// Login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email=? AND password=?";
  db.query(sql, [email, password], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.length > 0) {
      res.json(result[0]);
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });
});

module.exports = router;
