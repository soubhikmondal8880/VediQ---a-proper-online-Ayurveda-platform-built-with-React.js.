import React from "react";
import "./AboutUs.css";
import logo from "./logo.png";

const AboutUs = () => {
  return (
    <div className="about-container">
      <div className="about-card">
        <h1 className="about-title">About Us
           
        </h1>

       

        <p className="about-text">
          Welcome to <span className="highlight">VediQ</span>, a modern approach
          to the timeless wisdom of Ayurveda. Our mission is to bring natural
          healing, herbal remedies, and holistic wellness practices into
          everyday life through a trusted and user-friendly platform.
        </p>

        <div className="about-grid">
          <div className="about-box">
            <h2>✨ Our Mission</h2>
            <p>
              To promote health and wellness by integrating ancient Ayurvedic
              knowledge with modern solutions, making holistic care accessible
              for everyone.
            </p>
          </div>

          <div className="about-box">
            <h2>🌱 Our Vision</h2>
            <p>
              To build a world where natural remedies, mindful living, and
              sustainable wellness are embraced as a way of life.
            </p>
          </div>
        </div>

        <div className="about-offer">
          <h2>💡 What We Offer</h2>
          <ul>
            <li>Authentic Ayurvedic products and herbal supplements</li>
            <li>Natural remedies for daily health concerns</li>
            <li>Guidance on diet, lifestyle, and wellness practices</li>
            <li>A platform that bridges tradition with innovation</li>
          </ul>
        </div>

        <p className="about-footer">
          At <span className="highlight">VediQ</span>, we believe wellness is
          not just about treating illness, but about nurturing balance, harmony,
          and vitality in body, mind, and soul.
        </p>
        {/* Logo on the right side with background */}
        <div className="about-logo-box">
          <img src={logo} alt="VediQ Logo" />
        </div>
      </div>
      
    </div>
  );
};

export default AboutUs;
