// src/landingPage/products/BuyPage.js
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Products.css"; // reuse or create BuyPage.css

function BuyPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // cartItems passed from Products.js (via navigate state)
  const initialCart = location.state?.cartItems || [];
  const [cartItems, setCartItems] = useState(initialCart);

  // handle quantity update
  const updateQuantity = (id, qty) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, qty) } : item
      )
    );
  };

  // handle remove
  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // calculate total
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * (item.qty || 1),
    0
  );

  const placeOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    alert(
      `Order placed successfully!\n\nItems:\n${cartItems
        .map((i) => `${i.qty || 1} x ${i.name}`)
        .join("\n")}\n\nTotal: ₹${total}`
    );
    navigate("/"); // redirect to home (or thank-you page)
  };

  return (
    <div style={{ padding: 20 }}>
      

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p className="empty-text">🛒 Your cart is empty</p>
          <button onClick={() => navigate("/products")} className="shop-btn">
            Shop Now
          </button>
        </div>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ddd",
                padding: 12,
                borderRadius: 8,
                marginBottom: 12,
                background: "#fff",
              }}
            >
              <h3>{item.name}</h3>
              <p style={{ color: "#556b55" }}>{item.desc}</p>
              <p>Price: ₹{item.price}</p>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <label>Qty:</label>
                <input
                  type="number"
                  min="1"
                  value={item.qty || 1}
                  onChange={(e) =>
                    updateQuantity(item.id, parseInt(e.target.value || 1))
                  }
                  style={{
                    width: 60,
                    padding: 6,
                    borderRadius: 6,
                    border: "1px solid #ccc",
                  }}
                />

                <button
                  onClick={() => removeItem(item.id)}
                  style={{
                    padding: "6px 10px",
                    borderRadius: 6,
                    border: "none",
                    background: "#d9534f",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>

          <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
            <button
              onClick={placeOrder}
              style={{
                padding: "10px 16px",
                borderRadius: 8,
                border: "none",
                background: "#2d572c",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Place Order
            </button>

            <button
              onClick={() => navigate("/products")}
              style={{
                padding: "10px 16px",
                borderRadius: 8,
                border: "1px solid #2d572c",
                background: "#fff",
                color: "#2d572c",
                cursor: "pointer",
              }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default BuyPage;
