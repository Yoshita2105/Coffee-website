const express = require("express");
const router = express.Router();
const db = require("./db");

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const query = `SELECT * FROM users WHERE Email = ? AND Password_hash = ?`;
  db.query(query, [email, password], (err, result) => {
    if (err) {
      console.error("DB Error:", err.sqlMessage);
      return res.status(500).json({ message: "Database Error" });
    }

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid Email or Password" });
    }

    console.log(" Login successful!");
    res.json({ message: "Login successful!" });
  });
});

module.exports = router;
