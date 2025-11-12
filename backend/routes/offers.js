const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Get all offers
router.get("/", (req, res) => {
  db.query("SELECT * FROM offers ORDER BY start_date DESC", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// ✅ Add offer
router.post("/", (req, res) => {
  const { title, description, discount_percent, start_date, end_date, active } = req.body;
  const sql = `INSERT INTO offers (title, description, discount_percent, start_date, end_date, active)
    VALUES (?, ?, ?, ?, ?, ?)`;

  db.query(sql, [title, description, discount_percent, start_date, end_date, active], (err, result) => {
    if (err) return res.status(400).json({ error: err });
    res.json({ message: "Offer added", offer_id: result.insertId });
  });
});

// ✅ Delete offer
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM offers WHERE offer_id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Offer deleted" });
  });
});

module.exports = router;
