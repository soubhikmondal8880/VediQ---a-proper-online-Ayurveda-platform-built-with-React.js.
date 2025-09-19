// src/landingPage/payment/PaymentPage.js
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./PaymentPage.css";

function PaymentPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const products = state?.product ? [state.product] : state?.cartItems || [];
  const totalAmount = products.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);

  const handlePayment = () => {
    setTimeout(() => {
      setPaymentSuccess(true);
    }, 1500);
  };

  if (paymentSuccess) {
    return (
      <div className="payment-done">
        <h1>🎉 Payment Successful!</h1>
        <p>Thank you for your purchase.</p>
        <button onClick={() => navigate("/")}>Go to Home</button>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <div className="payment-card">
        <h2>Checkout</h2>

        <div className="product-summary">
          {products.map((item, index) => (
            <div key={index} className="cart-product">
              <img src={item.img} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price} x {item.qty || 1}</p>
              </div>
            </div>
          ))}
        </div>

        <h3>Total Amount: ₹{totalAmount}</h3>

        <div className="payment-form">
          <h3>Payment Details</h3>
          <input type="text" placeholder="Cardholder Name" />
          <input type="text" placeholder="Card Number" maxLength={16} />
          <div className="expiry-cvv">
            <input type="text" placeholder="MM/YY" maxLength={5} />
            <input type="text" placeholder="CVV" maxLength={3} />
          </div>
          <button onClick={handlePayment}>Pay Now</button>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;
