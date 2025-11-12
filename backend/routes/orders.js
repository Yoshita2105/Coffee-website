// routes/orders.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Create new order
router.post("/", (req, res) => {
  const { user_id, total_amount } = req.body;

  if (!user_id || !total_amount) {
    return res.status(400).json({ error: "user_id and total_amount required" });
  }

  const sql = "INSERT INTO orders (User_Id, total_amount) VALUES (?, ?)";
  db.query(sql, [user_id, total_amount], (err, result) => {
    if (err) {
      console.error("Error creating order:", err);
      return res.status(500).json({ error: err.message });
    }

    // Return the new order_id to frontend
    res.json({ order_id: result.insertId });
  });
});

// ✅ Add items to an order
router.post("/items", (req, res) => {
  const { order_id, items } = req.body;

  if (!order_id || !items || !Array.isArray(items)) {
    return res.status(400).json({ error: "order_id & items array required" });
  }

  const values = items.map((item) => [
    order_id,
    item.product_id,
    item.quantity,
    item.price,
  ]);

  const sql =
    "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ?";

  db.query(sql, [values], (err, result) => {
    if (err) {
      console.error("Error inserting order items:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true, message: "Order items added", result });
  });
});

// ✅ Get all orders with their items for a specific user
router.get("/user/:userId/details", (req, res) => {
  const { userId } = req.params;

  const sql = `
    SELECT o.*, 
           oi.product_id, oi.quantity, oi.price, 
           p.Name AS product_name, p.Image_url
    FROM orders o
    LEFT JOIN order_items oi ON o.Order_Id = oi.order_id
    LEFT JOIN products p ON oi.product_id = p.Product_Id
    WHERE o.User_Id = ?
    ORDER BY o.created_at DESC;
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("Error fetching order history:", err);
      return res.status(500).json({ error: err.message });
    }

    // Group by order_id
    const orders = {};
    results.forEach((row) => {
      if (!orders[row.Order_Id]) {
        orders[row.Order_Id] = {
          Order_Id: row.Order_Id,
          total_amount: row.total_amount,
          created_at: row.created_at,
          items: [],
        };
      }
      if (row.product_id) {
        orders[row.Order_Id].items.push({
          product_id: row.product_id,
          product_name: row.product_name,
          Image_url: row.Image_url,
          quantity: row.quantity,
          price: row.price,
        });
      }
    });

    res.json(Object.values(orders));
  });
});

module.exports = router;
