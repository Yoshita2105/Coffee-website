const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Get all categories
router.get("/", (req, res) => {
  db.query("SELECT * FROM categories", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// ✅ Add category
router.post("/", (req, res) => {
  const { Category_Name, Description, Image_URL } = req.body;
  db.query(
    "INSERT INTO categories (Category_Name, Description, Image_URL) VALUES (?,?,?)",
    [Category_Name, Description, Image_URL],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Category added ✅" });
    }
  );
});

// ✅ Update category
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { Category_Name, Description, Image_URL } = req.body;

  db.query(
    "UPDATE categories SET Category_Name=?, Description=?, Image_URL=? WHERE Category_Id=?",
    [Category_Name, Description, Image_URL, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Category updated ✅" });
    }
  );
});

// ✅ Delete category
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM categories WHERE Category_Id=?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Category deleted ❌" });
    }
  );
});

module.exports = router;
