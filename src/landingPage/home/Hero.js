import React, { useState, useEffect } from "react";
import "./Hero.css";
import immunityBooster from "./ProductsImage/immunityBooster.jpg";
import herbals from "./ProductsImage/herbals.jpg";
import hair from "./ProductsImage/hair.webp";
import remedies from "./ProductsImage/remedies.jpeg";
import juices from "./ProductsImage/juices.jpg"
import healthandwealth from "./ProductsImage/healthandwealth.avif";
import diabeties from "./ProductsImage/diabeties.jpeg";
import coldcough from "./ProductsImage/coldcough.jpeg";
import churnas from "./ProductsImage/churnas.webp";
import honey from "./ProductsImage/honey.jpg";
function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    "/bannerImage/banner1.jpg",
    "/bannerImage/banner2.jpg",
    "/bannerImage/banner3.jpg",
  ];

  const collections = [
   { link: "immunity.html", img: immunityBooster, title: "Immunity Booster" },
  { link: "pureherbs.html", img: herbals, title: "Pure Herbs" },
    { link: "immunity.html", img: hair, title: "Hair Shampoo" },
  { link: "pureherbs.html", img: remedies, title: "Remedies" },
    { link: "immunity.html", img: juices, title: "Herbal Juices" },
  { link: "pureherbs.html", img: healthandwealth, title: "Health & Wellness" },
   { link: "immunity.html", img: diabeties, title: "Diabetes Care" },
  { link: "pureherbs.html", img: coldcough, title: "Cold & Cough" },
    { link: "immunity.html", img: churnas, title: "Churnas" },
  { link: "pureherbs.html", img: honey, title: "Honey" },
  ];

  const totalSlides = slides.length;

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? totalSlides - 1 : prevIndex - 1
    );
  };

  // Auto slide every 6s
  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* SLIDER SECTION */}
      <div className="slider">
        <div
          className="slides"
          style={{
            transform: `translateX(-${currentIndex * 100}vw)`,
          }}
        >
          {slides.map((slide, index) => (
            <img key={index} src={slide} alt={`Slide ${index + 1}`} />
          ))}
        </div>
        <button className="arrow left" onClick={prevSlide}>
          ❮
        </button>
        <button className="arrow right" onClick={nextSlide}>
          ❯
        </button>
      </div>

      {/* COLLECTION SECTION */}
      <div className="collections">
        <h2>Shop By Collections</h2>
        <div className="collection-grid">
          {collections.map((item, index) => (
            <a key={index} href={item.link} className="collection-item">
              <img src={item.img} alt={item.title} />
              <p>{item.title}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Hero;
