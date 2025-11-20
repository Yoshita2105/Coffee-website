// Example React code (OrderHistory.jsx)
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function OrderHistory({ userId }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:5000/orders/user/${userId}/details`)
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, [userId]);

  return (
    <div className="order-history">
      <h2>My Order History</h2>
      {orders.map(order => (
        <div key={order.Order_Id} className="order-card">
          <h3>Order #{order.Order_Id}</h3>
          <p>Total: ₹{order.total_amount}</p>
          <p>Date: {new Date(order.created_at).toLocaleString()}</p>
          <div className="order-items">
            {order.items.map((item, i) => (
              <div key={i} className="item">
                <img src={item.Image_url} alt={item.product_name} />
                <div>
                  <p>{item.product_name}</p>
                  <p>Qty: {item.quantity}</p>
                  <p>Price: ₹{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
