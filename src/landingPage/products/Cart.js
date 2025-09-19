// src/landingPage/cart/Cart.js
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const location = useLocation();
  const navigate = useNavigate();
  const cartItems = location.state?.cartItems || [];

  const removeItem = (index) => {
    cartItems.splice(index, 1);
    navigate("/cart", { state: { cartItems: [...cartItems] } });
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    // Pass all cart items to the PaymentPage
    navigate("/buy", { state: { cartItems } });
  };

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item, index) => (
              <div key={index} className="cart-row">
                <div>
                  <h3>{item.name}</h3>
                  <p>₹{item.price} x {item.qty}</p>
                </div>
                <button className="remove-btn" onClick={() => removeItem(index)}>Remove</button>
              </div>
            ))}
          </div>
          <h3 className="total">Total: ₹{total}</h3>
          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
