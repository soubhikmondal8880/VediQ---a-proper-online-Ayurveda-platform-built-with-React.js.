import React, { useState } from "react";
import "./Consultation.css";

function Consultation() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="consultation-container">
      {!formSubmitted ? (
        <>
          <h1>Free Consultation</h1>
          <p>
            Get a free consultation with our experts. Fill out the form below and
            we’ll get back to you within 24 hours.
          </p>

          <form className="consultation-form" onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="tel" placeholder="Phone Number" required />
            <textarea placeholder="Tell us about your needs..." required></textarea>
            <button type="submit">Book Consultation</button>
          </form>
        </>
      ) : (
        <div className="success-message">
          <h2>🎉 Thank you for booking!</h2>
          <p>Our team will contact you within 24 hours.</p>
        </div>
      )}
    </div>
  );
}

export default Consultation;
