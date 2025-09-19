import React, { useState, useEffect } from "react";
import "./Navbar.css";
import logo from "./home/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart, faSearch, faUser, faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // ✅ Check login status from localStorage
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
  }, []);

  // ✅ Handle account click
  const handleAccountClick = () => {
    if (isLoggedIn) {
      navigate("/account"); // If logged in → go to Account page
    } else {
      navigate("/login"); // If not logged in → go to Login page
    }
    closeMenu();
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <NavLink to="/" onClick={closeMenu}>
          <img src={logo} alt="Logo" />
        </NavLink>
      </div>

      {/* Hamburger Menu (Mobile) */}
      <div className="hamburger" onClick={toggleMenu}>
        <FontAwesomeIcon icon={isOpen ? faTimes : faBars} size="lg" />
      </div>

      {/* Nav Links */}
      <ul className={`nav-links ${isOpen ? "active" : ""}`}>
        <li>
          <NavLink to="/login" onClick={closeMenu} className={({ isActive }) => (isActive ? "active-link" : "")}>
            Login
          </NavLink>
        </li>
        <li>
          <NavLink to="/signup" onClick={closeMenu} className={({ isActive }) => (isActive ? "active-link" : "")}>
            Signup
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" onClick={closeMenu} className={({ isActive }) => (isActive ? "active-link" : "")}>
            About Us
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" onClick={closeMenu} className={({ isActive }) => (isActive ? "active-link" : "")}>
            Products
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/consult"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "active-link consultation-btn" : "consultation-btn")}
          >
            Free Consultation
          </NavLink>
        </li>
        <li>
          <NavLink to="/blog" onClick={closeMenu} className={({ isActive }) => (isActive ? "active-link" : "")}>
            Blogs
          </NavLink>
        </li>
      </ul>

      {/* Icons */}
      <div className={`nav-icons ${isOpen ? "active" : ""}`}>
        <NavLink to="/cart" onClick={closeMenu} className={({ isActive }) => (isActive ? "active-link" : "")}>
          <FontAwesomeIcon icon={faShoppingCart} />
        </NavLink>
        <NavLink to="/search" onClick={closeMenu} className={({ isActive }) => (isActive ? "active-link" : "")}>
          <FontAwesomeIcon icon={faSearch} />
        </NavLink>

        {/* Account → Login or Account based on state */}
        <span onClick={handleAccountClick} className="account-icon">
          <FontAwesomeIcon icon={faUser} />
        </span>
      </div>
    </nav>
  );
}

export default Navbar;
