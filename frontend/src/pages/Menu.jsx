import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Menu.css";

export default function Menu() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart")) || []);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const catRes = await axios.get("http://localhost:3003/api/categories");
        const prodRes = await axios.get("http://localhost:3003/api/products");
        setCategories(catRes.data);
        setProducts(prodRes.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data", error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const goToOrderSummary = () => {
    if (cart.length === 0) {
      return alert("Cart empty ☕ Add items first");
    }
    navigate("/order");
  };

  const filteredProducts = products.filter((product) => {
    const matchCategory = selectedCategory === "All" || product.Category_Id == selectedCategory;
    const matchSearch = product.Name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((i) => i.Product_Id === product.Product_Id);
      if (exist) {
        return prev.map((i) =>
          i.Product_Id === product.Product_Id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  if (loading) return <div className="loading-text">Loading Menu...</div>;

  return (
    <>
      {/* ✅ Sticky Top Header with Home button */}
      {/* ✅ Sticky Top Header with Home button */}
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
    gap: "10px",
  }}
>
  {/* ✅ Left side buttons (Home + Logout) */}
  <div style={{ display: "flex", gap: "10px" }}>
    <button
      onClick={() => navigate("/")}
      style={{
        border: "none",
        background: "#6f4e37",
        color: "#fff",
        padding: "8px 14px",
        borderRadius: "5px",
        cursor: "pointer",
        fontWeight: "bold",
      }}
    >
      ⬅ Home
    </button>

    <button
      onClick={() => {
        localStorage.removeItem("user");
        navigate("/login");
      }}
      style={{
        border: "none",
        background: "#6f4e37",
        color: "#fff",
        padding: "8px 14px",
        borderRadius: "5px",
        cursor: "pointer",
        fontWeight: "bold",
      }}
    >
      🚪 Logout
    </button>
  </div>

  {/* ✅ Right side Search + Category + Cart */}
  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
    <input
      type="text"
      placeholder="Search coffee..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{ padding: "7px", borderRadius: "5px", width: "150px" }}
    />

    <select
      value={selectedCategory}
      onChange={(e) => setSelectedCategory(e.target.value)}
      style={{ padding: "7px", borderRadius: "5px" }}
    >
      <option value="All">All</option>
      {categories.map((cat) => (
        <option key={cat.Category_Id} value={cat.Category_Id}>
          {cat.Category_Name}
        </option>
      ))}
    </select>

    <button
      onClick={goToOrderSummary}
      style={{
        padding: "8px 14px",
        borderRadius: "5px",
        background: "#6f4e37",
        color: "#fff",
        border: "none",
        cursor: "pointer",
        fontWeight: "bold",
      }}
    >
      🧾 Order ({cart.length})
    </button>
  </div>
</div>



      <div className="menu-container">
        

        <div className="card-grid">
          {filteredProducts.length === 0 ? (
            <p className="no-products">No products found ☕</p>
          ) : (
            filteredProducts.map((product) => {
              const cartItem = cart.find((i) => i.Product_Id === product.Product_Id);

              return (
                <div className="card" key={product.Product_Id}>
                  <img src={product.Image_url} alt={product.Name} className="card-img" />
                  <h3>{product.Name}</h3>
                  <p>{product.Description}</p>
                  <span className="price">₹{product.Price}</span>

                  {cartItem ? (
                    <div className="qty-box">
                      <button
                        className="qty-btn"
                        onClick={() =>
                          setCart((prev) =>
                            prev
                              .map((i) =>
                                i.Product_Id === product.Product_Id
                                  ? { ...i, quantity: i.quantity - 1 }
                                  : i
                              )
                              .filter((i) => i.quantity > 0)
                          )
                        }
                      >
                        −
                      </button>

                      <span className="qty-text">{cartItem.quantity}</span>

                      <button className="qty-btn" onClick={() => addToCart(product)}>
                        +
                      </button>
                    </div>
                  ) : (
                    <button className="add-btn" onClick={() => addToCart(product)}>
                      Add to Cart
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
}
