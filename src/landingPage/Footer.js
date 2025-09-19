import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import logo from "./home/logo.png"; 


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        <a href="/">
          <img src={logo} alt="VediQ Logo" />
        </a>
      </div>

      <div className="footer-container">
        {/* About Us */}
        <div className="footer-column">
          <h4>About Us</h4>
          <ul>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Media</li>
            <li>Work with us</li>
            <li>Blog</li>
            <li>Collaborate / Become Affiliate</li>
            <li>Consult</li>
          </ul>
        </div>

        {/* Your Account */}
        <div className="footer-column">
          <h4>Your Account</h4>
          <ul>
            <li>Login</li>
            <li>Create Account</li>
            <li>Rewards</li>
            <li>Track Order</li>
          </ul>
        </div>

        {/* Policies */}
        <div className="footer-column">
          <h4>Policies</h4>
          <ul>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Shipping Policy</li>
            <li>Return Policy</li>
            <li>Disclaimer</li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="footer-column">
          <h4>Let’s Connect</h4>
          <div className="footer-socials">
            <a href="#"><FaXTwitter /></a>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaYoutube /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
