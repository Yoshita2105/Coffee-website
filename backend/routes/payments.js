require("dotenv").config();
const express = require("express");
const Razorpay = require("razorpay");
const crypto = require("crypto");
const router = express.Router();


const razorpay = new Razorpay({
key_id: process.env.RAZORPAY_KEY_ID,
key_secret: process.env.RAZORPAY_KEY_SECRET
});


router.post("/create-order", async (req, res) => {
try {
const { amount } = req.body;
const order = await razorpay.orders.create({
amount: amount * 100,
currency: "INR",
receipt: `rcpt_${Date.now()}`
});
res.json(order);
} catch (err) {
res.status(500).json(err);
}
});


router.post("/verify", (req, res) => {
const { razorpay_order_id, razorpay_payment_id, razorpay_signature, order_id } = req.body;


const body = razorpay_order_id + "|" + razorpay_payment_id;
const expectedSignature = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET).update(body).digest("hex");


if (expectedSignature === razorpay_signature) {
return res.json({ success: true });
}


res.json({ success: false });
});


module.exports = router;