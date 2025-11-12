require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route imports
const signupRoutes = require("./Sign");
const loginRoutes = require("./Login_singup");
const authRoutes = require("./routes/auth");
const categoryRoutes = require("./routes/categories");
const offerRoutes = require("./routes/offers");
const orderRoutes = require("./routes/orders");
const productRoutes = require("./routes/products");
// const paymentRoutes = require("./routes/payments");
const orderItem = require("./routes/orderItems");

// Old Login routes
app.use("/api", signupRoutes);
app.use("/api", loginRoutes);

// New Routes
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/offers", offerRoutes);
app.use("/api/products", productRoutes);

app.use("/api/orders", orderRoutes);
app.use("/api/orderItem", orderItem);


// app.use("/api/payments", require("./routes/payments"));

// ✅ Start Server
app.listen(process.env.PORT || 3003, () => {
  console.log(`✅ Server running at http://localhost:${process.env.PORT || 3003}`);
});
