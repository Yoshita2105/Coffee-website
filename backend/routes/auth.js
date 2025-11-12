const express = require("express");
const router = express.Router();
const db = require("../db");

// Signup
router.post("/signup", (req, res) => {
  const { name, email, password } = req.body;
  const sql = "INSERT INTO users (name, email, password) VALUES (?,?,?)";
  
  db.query(sql, [name, email, password], (err) => {
    if (err) return res.json(err);
    res.json({ message: "Signup Successful ✅" });
  });
});

// Login
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  const sql = "SELECT * FROM users WHERE email=? AND password=?";
  
  db.query(sql, [email, password], (err, result) => {
    if (err) return res.json(err);
    if (result.length > 0) res.json({ message: "Login Success ✅", user: result[0] });
    else res.json({ message: "Invalid Credentials ❌" });
  });
});

module.exports = router;
