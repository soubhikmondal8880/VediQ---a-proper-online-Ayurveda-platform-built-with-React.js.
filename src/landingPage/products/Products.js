// src/landingPage/products/Products.js
import React, { useState } from "react";
import "./Products.css";
import { useNavigate } from "react-router-dom";

// Import product images with unique names
import product1 from "./productsImage/product1.avif";
import product2 from "./productsImage/product2.webp";
import product3 from "./productsImage/product3.webp";
import product4 from "./productsImage/product4.webp";
import product5 from "./productsImage/product5.jpg";
import product6 from "./productsImage/product6.jpg";
import product7 from "./productsImage/product7.jpg";
import product8 from "./productsImage/product8.jpeg";
import product9 from "./productsImage/product9.jpeg";
import product10 from "./productsImage/product10.webp";

function Products() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  const products = [
    { id: 1, name: "Ashwagandha Capsules", price: 299, desc: "Supports stress relief & stamina", img: product1 },
    { id: 2, name: "Neem Powder", price: 199, desc: "Natural blood purifier", img: product2 },
    { id: 3, name: "Amla Juice", price: 399, desc: "Rich source of Vitamin C", img: product3 },
    { id: 4, name: "Turmeric Tablets", price: 249, desc: "Anti-inflammatory support", img: product4 },
    { id: 5, name: "Brahmi Drops", price: 349, desc: "Memory & focus support", img: product5 },
    { id: 6, name: "Shatavari Syrup", price: 459, desc: "Female health tonic", img: product6 },
    { id: 7, name: "Triphala Powder", price: 179, desc: "Digestive support", img: product7 },
    { id: 8, name: "Giloy Capsules", price: 329, desc: "Immunity booster", img: product8 },
    { id: 9, name: "Moringa Powder", price: 219, desc: "Nutrition rich superfood", img: product9 },
    { id: 10, name: "Karela Juice", price: 189, desc: "Helps manage blood sugar", img: product10 },
  ];

  const addToCart = (product) => {
    setCartItems((prev) => [...prev, { ...product, qty: 1 }]);
  };

  const buyNow = (product) => {
    navigate("/buy", { state: { product } });
  };

  return (
    <div className="product-page">
      {/* Page Title */}
      <h1 className="products-title">Our Products</h1>

      {/* Cart Bar */}
      <div className="cart-bar">
        <h2>🛒 Cart: {cartItems.length}</h2>
        {cartItems.length > 0 && (
          <div className="cart-actions">
            <button
              className="view-cart-btn"
              onClick={() => navigate("/cart", { state: { cartItems } })}
            >
              View Cart
            </button>
          </div>
        )}
      </div>

      {/* Products Grid */}
      <div className="products">
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.img} alt={item.name} className="product-img" />
            <h3>{item.name}</h3>
            <p className="desc">{item.desc}</p>
            <p className="price">₹{item.price}</p>
            <div className="product-actions">
              <button className="add-btn" onClick={() => addToCart(item)}>
                Add to Cart
              </button>
              <button className="buy-btn" onClick={() => buyNow(item)}>
                Buy
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
