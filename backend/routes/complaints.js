const express = require("express");
const router = express.Router();
const db = require("../db");

// Add complaint
router.post("/add", (req, res) => {
  const { user_id, category, description } = req.body;

  const sql =
    "INSERT INTO complaints (user_id, category, description) VALUES (?, ?, ?)";

  db.query(sql, [user_id, category, description], (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Complaint submitted successfully" });
  });
});

router.get("/", (req, res) => {
  db.query("SELECT * FROM complaints", (err, results) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(results);
  });
});

// Get complaints of logged-in user
router.get("/user/:id", (req, res) => {
  const userId = req.params.id;

  db.query(
    "SELECT * FROM complaints WHERE user_id=?",
    [userId],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});


// Update complaint status
router.post("/update", (req, res) => {
  const { id, status } = req.body;

  db.query(
    "UPDATE complaints SET status=? WHERE id=?",
    [status, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Status updated" });
    }
  );
});

module.exports = router;
