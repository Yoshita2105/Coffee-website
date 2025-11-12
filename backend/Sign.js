const express = require("express");
const router = express.Router();
const db = require("./db");

router.post("/signup", (req, res) => {
  const { fullname, email, mobile, password } = req.body;

  if (!fullname || !email || !mobile || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const query = `INSERT INTO users (Name, Email, Password_hash, Phone) VALUES (?, ?, ?, ?)`;
  db.query(query, [fullname, email, password, mobile], (err, result) => {
    if (err) {
      console.error("DB Error:", err.sqlMessage);
      return res.status(500).json({ message: "Database Error" });
    }
    console.log("Signup successful!");
    res.json({ message: "Signup successful!" });
  });
});

module.exports = router;
