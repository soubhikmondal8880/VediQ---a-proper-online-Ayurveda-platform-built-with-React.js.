import React, { useEffect, useState } from "react";
import "./Customers.css";

const testimonials = [
  {
    text: "I got this product four days ago and I can say with confidence that it's an amazing product. I feel High energy, zero bloating, clear motions. Thank you for this product.",
    author: "Praveen Bellur",
  },
  {
    text: "Very good medicine. I am using last 2 months onwards and 3 bottles completed. Before my blood cholesterol was 324 now it's 146. Thanks to Krishna Herbal for such a valuable product.",
    author: "Goki Karthi",
  },
  {
    text: "Amazing product! Helped me control my sugar level. I recommend it to everyone.",
    author: "Priya Sharma",
  },
  {
    text: "This herbal product improved my energy levels. Truly satisfied with the results.",
    author: "Ramesh Kumar",
  },
  {
    text: "Excellent product with real results. My health has improved significantly.",
    author: "Anjali Verma",
  },
];

function Customers() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="testimonial-section">
      <h2 className="testimonial-title">From Our Customers</h2>
      <div className="testimonial-card">
        <div className="stars">★★★★★</div>
        <p className="testimonial-text">{testimonials[index].text}</p>
        <div className="author">{testimonials[index].author}</div>
      </div>

      <div className="dots">
        {testimonials.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          ></span>
        ))}
      </div>
    </div>
  );
}

export default Customers;
