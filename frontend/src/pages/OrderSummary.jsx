import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/OrderSummary.css";
import { useNavigate } from "react-router-dom";

export default function OrderSummary() {
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("cart")) || []
  );
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [loadingCoffee, setLoadingCoffee] = useState(false);
  const navigate = useNavigate();

  // Save cart to localStorage when changed
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const total = cart.reduce((sum, item) => sum + item.Price * item.quantity, 0);

  const removeItem = (productId) => {
    const updatedCart = cart.filter((item) => item.Product_Id !== productId);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("🛒 Your cart is empty!");
      return;
    }

    setIsPlacingOrder(true);
    setLoadingCoffee(true);

    try {
      // ✅ 1️⃣ Create order
      const orderRes = await axios.post("http://localhost:3003/api/orders", {
        user_id: 1, // Replace with real user_id from login session
        total_amount: total,
      });

      const order_id = orderRes.data.order_id;

      // ✅ 2️⃣ Add order items
      const items = cart.map((item) => ({
        product_id: item.Product_Id,
        quantity: item.quantity,
        price: item.Price,
      }));

      await axios.post("http://localhost:3003/api/orders/items", {
        order_id,
        items,
      });

      // ✅ 3️⃣ Clear cart & navigate
      localStorage.removeItem("cart");
      setCart([]);

      alert("✅ Order placed successfully!");
      setTimeout(() => navigate(`/order-details/${1}`), 800); // Pass user_id or use context
    } catch (error) {
      console.error("Order error:", error.response?.data || error.message);
      alert("❌ Failed to place order! Check backend console for more info.");
    } finally {
      setIsPlacingOrder(false);
      setTimeout(() => setLoadingCoffee(false), 800);
    }
  };

  if (loadingCoffee) {
    return (
      <div className="coffee-loader">
        <div className="loader-cup"></div>
        <p>Brewing your order...</p>
      </div>
    );
  }

  return (
    <>
      {/* ✅ Top Navbar */}
      <div
        style={{
          width: "100%",
          background: "#f5ebe0",
          padding: "12px 15px",
          position: "sticky",
          top: 0,
          zIndex: 999,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={() => navigate("/")}
            style={buttonStyle("#6f4e37")}
          >
            ⬅ Home
          </button>
          <button
            onClick={() => navigate("/menu")}
            style={buttonStyle("#6f4e37")}
          >
            ☕ Menu
          </button>
          <button
            onClick={() => {
              localStorage.removeItem("user");
              navigate("/login");
            }}
            style={buttonStyle("#b53b3b")}
          >
            🚪 Logout
          </button>
        </div>
      </div>

      {/* ✅ Order Summary */}
      <div className="summary-wrapper">
        <div className="order-box">
          <h2>Order Summary</h2>

          <div className="order-list">
            {cart.map((item) => (
              <div key={item.Product_Id} className="order-item">
                <img src={item.Image_url} alt={item.Name} />
                <div>
                  <h4>{item.Name}</h4>
                  <span>
                    ₹{item.Price} × {item.quantity}
                  </span>
                </div>
                <strong>₹{item.Price * item.quantity}</strong>
                <button
                  className="delete-btn"
                  onClick={() => removeItem(item.Product_Id)}
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          <div className="order-total">
            <span style={{ fontWeight: "bold" }}>🛒 Items: {cart.length}</span>
            <span style={{ fontWeight: "bold", marginLeft: "220px" }}>
              Total =
            </span>
            <strong>₹{total}</strong>
          </div>

          <button
            className="btn-order"
            onClick={placeOrder}
            disabled={isPlacingOrder}
          >
            {isPlacingOrder ? "Processing..." : "Confirm Order"}
          </button>
        </div>
      </div>
    </>
  );
}

const buttonStyle = (bg) => ({
  border: "none",
  background: bg,
  color: "#fff",
  padding: "8px 14px",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold",
});
