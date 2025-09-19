import React from "react";
import "./Awards.css";

const awardsList = [
  {
    year: "2023",
    title: "Best Ayurvedic Healthcare Brand",
    description:
      "Honored for excellence in holistic healing and natural wellness solutions.",
  },
  {
    year: "2022",
    title: "Excellence in Herbal Innovation",
    description:
      "Awarded for developing unique herbal formulations that improved patient care.",
  },
  {
    year: "2021",
    title: "Trusted Ayurveda Center",
    description:
      "Recognized as one of the most trusted names in Ayurveda by healthcare experts.",
  },
  {
    year: "2020",
    title: "International Recognition",
    description:
      "Received global recognition for promoting Ayurveda and wellness worldwide.",
  },
];

function Awards() {
  return (
    <div className="awards-section">
      <h2 className="awards-title">Our Prestigious Awards</h2>
      <p className="awards-intro">
        Celebrating our journey in Ayurveda with awards that reflect trust,
        dedication, and excellence in holistic healthcare.
      </p>

      <div className="awards-timeline">
        {awardsList.map((award, index) => (
          <div className="award-item" key={index}>
            <div className="award-year">{award.year}</div>
            <div className="award-content">
              <h3 className="award-name">{award.title}</h3>
              <p className="award-description">{award.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Awards;
