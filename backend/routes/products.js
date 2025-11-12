const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all products
router.get("/", (req, res) => {
  db.query("SELECT * FROM product", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});


//  Add product
router.post("/", (req, res) => {
  const { Name, Category_Id, Price, Image_URL, Description } = req.body;

  const sql = `INSERT INTO product (Name, Category_Id, Price, Image_URL, Description) 
               VALUES (?,?,?,?,?)`;

  db.query(sql, [Name, Category_Id, Price, Image_URL, Description], (err) => {
    if (err) {
      console.log("INSERT ERROR:", err);
      return res.status(500).json(err);
    }
    res.json({ message: "Product added " });
  });
});

// Update product
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { Name, Category_Id, Price, Image_URL, Description } = req.body;

  const sql = `UPDATE product 
               SET Name=?, Category_Id=?, Price=?, Image_URL=?, Description=?
               WHERE Product_Id=?`;

  db.query(sql, [Name, Category_Id, Price, Image_URL, Description, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Product updated " });
  });
});

//  Delete product
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM product WHERE Product_Id=?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Product deleted " });
  });
});

module.exports = router;
