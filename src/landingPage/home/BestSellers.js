import React from "react";
import "./BestSellers.css";
import Ashwagandha from "./ProductsImage/Ashwagandha.webp";
import Herbals from "./ProductsImage/herbals.jpg";
import HairCare from "./ProductsImage/hair.webp";
import Remedies from "./ProductsImage/remedies.jpeg"; // corrected extension
import Juices from "./ProductsImage/juices.jpg";     // corrected extension

const products = [
  { id: 1, name: "Ashwagandha", image: Ashwagandha, price: "₹2,000" },
  { id: 2, name: "Herbals", image: Herbals, price: "₹1,500" },
  { id: 3, name: "Hair Care", image: HairCare, price: "₹2,500" },
  { id: 4, name: "Natural Remedies", image: Remedies, price: "₹1,800" },
  { id: 5, name: "Fresh Juices", image: Juices, price: "₹1,200" },
];

const BestSellers = () => {
  return (
    <section className="best-sellers">
      <h2 className="section-title">Best Sellers</h2>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="price">{product.price}</p>
              <a href="#" className="add">Buy Now</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestSellers;
