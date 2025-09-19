import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./landingPage/home/HomePage";
import Signup from "./landingPage/signup/Signup";
import Login from "./landingPage/login/Login";
import AboutMain from "./landingPage/about/AboutMain";
import Products from "./landingPage/products/Products";   
import PaymentPage from "./landingPage/products/PaymentPage";
import Cart from "./landingPage/products/Cart";
import Consultation from "./landingPage/consultation/Consultation";
import Blog from "./landingPage/blogsPage/Blog";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<AboutMain />} />
        <Route path="/products" element={<Products />} />
        <Route path="/buy" element={<PaymentPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/consult" element={<Consultation />} />
        <Route path="/blog" element={<Blog />} /> {/* ✅ Correct */}
      </Routes>
    </>
  );
}

export default App;
