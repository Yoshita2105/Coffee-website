import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Admin.css";

export default function AdminDashboard() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("categories");
  const [search, setSearch] = useState("");

  // ✅ Category Form
  const [categoryForm, setCategoryForm] = useState({
    Category_Id: "",
    Category_Name: "",
    Description: "",
    Image_URL: "",
  });

  // ✅ Product Form
  const [productForm, setProductForm] = useState({
    Product_Id: "",
    Name: "",
    Category_Id: "",
    Price: "",
    Image_URL: "",
    Description: "",
  });

  useEffect(() => {
    fetchCategories();
    fetchProducts();
    fetchOrders();
  }, []);

  const fetchCategories = () => {
    axios.get("http://localhost:3003/api/categories")
      .then(res => setCategories(res.data));
  };

  const fetchProducts = () => {
    axios.get("http://localhost:3003/api/products")
      .then(res => setProducts(res.data));
  };

  const fetchOrders = () => {
    axios.get("http://localhost:3003/api/orders/admin/all")
      .then(res => setOrders(res.data))
      .catch(err => console.log(err));
  };

  // ✅ Group Orders (since backend sends flat rows)
  const groupedOrders = orders.reduce((acc, item) => {
    if (!acc[item.order_id]) {
      acc[item.order_id] = {
        Order_Id: item.order_id,
        User_Id: item.user_id,
        user_name: item.user_name,
        status: item.order_status,
        items: [],
      };
    }
    acc[item.order_id].items.push({
      product_name: item.product_name,
      quantity: item.quantity,
      price: item.price,
    });
    return acc;
  }, {});

  // ✅ Update Order Status
  const updateStatus = (orderId, status) => {
    axios.put(`http://localhost:3003/api/orders/admin/${orderId}/status`, { status })
      .then(() => {
        fetchOrders();
        alert("✅ Order status updated");
      })
      .catch(() => alert("❌ Update failed"));
  };

  // ✅ Category Submit
  const handleCategorySubmit = async () => {
    try {
      const payload = {
        Category_Name: categoryForm.Category_Name,
        Description: categoryForm.Description,
        Image_URL: categoryForm.Image_URL,
      };

      if (categoryForm.Category_Id) {
        await axios.put(`http://localhost:3003/api/categories/${categoryForm.Category_Id}`, payload);
        alert("Category Updated ✅");
      } else {
        await axios.post("http://localhost:3003/api/categories", payload);
        alert("Category Added ✅");
      }

      fetchCategories();
      setCategoryForm({ Category_Id: "", Category_Name: "", Description: "", Image_URL: "" });

    } catch (err) {
      console.log(err);
      alert("Backend error — check console ❗");
    }
  };

  const editCategory = (c) => {
    setActiveTab("categories");
    setCategoryForm({
      Category_Id: c.Category_Id ?? c.category_id ?? "",
      Category_Name: c.Category_Name ?? c.category_name ?? "",
      Description: c.Description ?? c.description ?? "",
      Image_URL: c.Image_URL ?? c.image_url ?? "",
    });
  };

  const deleteCategory = (id) =>
    axios.delete(`http://localhost:3003/api/categories/${id}`).then(fetchCategories);

  // ✅ Product Submit
  const handleProductSubmit = async () => {
    try {
      const payload = {
        Name: productForm.Name,
        Category_Id: productForm.Category_Id ? Number(productForm.Category_Id) : null,
        Price: productForm.Price ? Number(productForm.Price) : 0,
        Image_URL: productForm.Image_URL,
        Description: productForm.Description || "",
      };

      if (productForm.Product_Id) {
        await axios.put(`http://localhost:3003/api/products/${productForm.Product_Id}`, payload);
        alert("Product Updated ✅");
      } else {
        await axios.post("http://localhost:3003/api/products", payload);
        alert("Product Added ✅");
      }

      fetchProducts();
      setProductForm({ Name: "", Category_Id: "", Price: "", Image_URL: "", Description: "" });

    } catch (err) {
      console.error(err);
      alert("Error saving product — check console");
    }
  };

  const editProduct = (p) => {
    setActiveTab("products");
    setProductForm({
      Product_Id: p.Product_Id ?? p.product_id ?? "",
      Name: p.Name ?? p.name ?? "",
      Category_Id: p.Category_Id ?? p.category_id ?? "",
      Price: p.Price ?? p.price ?? "",
      Image_URL: p.Image_URL ?? p.Image_url ?? "",
      Description: p.Description ?? p.description ?? "",
    });
  };

  const deleteProduct = (id) =>
    axios.delete(`http://localhost:3003/api/products/${id}`).then(fetchProducts);

  return (
    <div className="admin-container">
      <h1 className="admin-title">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="admin-topbar">
        <div className="tabs">
          <button className={`tab-btn ${activeTab === "categories" ? "active" : ""}`} onClick={() => setActiveTab("categories")}>
            Categories
          </button>
          <button className={`tab-btn ${activeTab === "products" ? "active" : ""}`} onClick={() => setActiveTab("products")}>
            Products
          </button>
          <button className={`tab-btn ${activeTab === "orders" ? "active" : ""}`} onClick={() => setActiveTab("orders")}>
            Orders
          </button>
        </div>
        <input type="text" className="admin-search" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {/* ---------------- CATEGORIES ---------------- */}
      {activeTab === "categories" && (
        <div className="admin-section">
          <h2>Category Form</h2>
          <input placeholder="Name" value={categoryForm.Category_Name} onChange={(e) => setCategoryForm({ ...categoryForm, Category_Name: e.target.value })} />
          <input placeholder="Image URL" value={categoryForm.Image_URL} onChange={(e) => setCategoryForm({ ...categoryForm, Image_URL: e.target.value })} />
          <textarea placeholder="Description" value={categoryForm.Description} onChange={(e) => setCategoryForm({ ...categoryForm, Description: e.target.value })}></textarea>
          <button onClick={handleCategorySubmit} className="save">Save Category</button>

          <div className="card-grid">
            {categories.filter((c) => c.Category_Name.toLowerCase().includes(search.toLowerCase())).map((c) => (
              <div key={c.Category_Id} className="card">
                <img src={c.Image_URL} onError={(e) => (e.target.src = "https://via.placeholder.com/150")} className="card-img" />
                <h3>{c.Category_Name}</h3>
                <p>{c.Description}</p>
                <div className="card-actions">
                  <button onClick={() => editCategory(c)}>Edit</button>
                  <button onClick={() => deleteCategory(c.Category_Id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ---------------- PRODUCTS ---------------- */}
      {activeTab === "products" && (
        <div className="admin-section">
          <h2>Product Form</h2>
          <input placeholder="Name" value={productForm.Name} onChange={(e) => setProductForm({ ...productForm, Name: e.target.value })} />
          <select value={productForm.Category_Id} onChange={(e) => setProductForm({ ...productForm, Category_Id: e.target.value })} className="admin-select">
            <option value="">-- Select Category --</option>
            {categories.map((c) => (
              <option key={c.Category_Id} value={c.Category_Id}>{c.Category_Name}</option>
            ))}
          </select>
          <input placeholder="Price" value={productForm.Price} onChange={(e) => setProductForm({ ...productForm, Price: e.target.value })} />
          <input placeholder="Image URL" value={productForm.Image_URL} onChange={(e) => setProductForm({ ...productForm, Image_URL: e.target.value })} />
          <textarea placeholder="Description" value={productForm.Description} onChange={(e) => setProductForm({ ...productForm, Description: e.target.value })}></textarea>
          <button onClick={handleProductSubmit} className="button">Save Product</button>

          <div className="card-grid">
            {products.filter((p) => p.Name.toLowerCase().includes(search.toLowerCase())).map((p) => (
              <div key={p.Product_Id} className="card">
                <img src={p.Image_url} onError={(e) => (e.target.src = "https://via.placeholder.com/150")} className="card-img" />
                <h3>{p.Name}</h3>
                <p>{p.Description}</p>
                <p className="price">₹{p.Price}</p>
                <div className="card-actions">
                  <button onClick={() => editProduct(p)}>Edit</button>
                  <button onClick={() => deleteProduct(p.Product_Id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ---------------- ORDERS ---------------- */}
      {activeTab === "orders" && (
        <div className="admin-orders">
          <h2>All Orders</h2>

          {Object.values(groupedOrders).map((order) => (
            <div key={order.Order_Id} className="order-box">
              <p><b>Order ID:</b> {order.Order_Id}</p>
              <p><b>Customer:</b> {order.user_name} (ID: {order.User_Id})</p>

              <table className="order-table">
                <thead>
                  <tr><th>Product</th><th>Qty</th><th>Price</th></tr>
                </thead>
                <tbody>
                  {order.items.map((item, i) => (
                    <tr key={i}>
                      <td>{item.product_name}</td>
                      <td>{item.quantity}</td>
                      <td>₹{item.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p><b>Status:</b> {order.status}</p>

              <select value={order.status} onChange={(e) => updateStatus(order.Order_Id, e.target.value)}>
                <option value="pending">Pending</option>
                <option value="confirm">Confirm</option>
                <option value="preparing">Preparing</option>
                <option value="ready">Ready</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
