const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Add order items to DB
router.post("/", (req, res) => {
  const { order_id, items } = req.body;

  if (!order_id || !items || !Array.isArray(items)) {
    return res.status(400).json({ error: "order_id & items array required" });
  }

  const values = items.map((i) => [
    order_id,
    i.product_id,
    i.quantity,
    i.price,
  ]);

  const sql =
    "INSERT INTO order_items (Order_Id, Product_Id, quantity, price) VALUES ?";

  db.query(sql, [values], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Order items added ✅" });
  });
});

module.exports = router;
