import React from "react";
import "./Teams.css";

// Import images properly
import drAnanya from "./ProductsImage/dr.Ananya.avif";
import drRajesh from "./ProductsImage/dr.rajesh.jpeg";
import drKavita from "./ProductsImage/dr.kavita.jpeg";
import drArvind from "./ProductsImage/dr.arvind.jpeg";

const teamMembers = [
  {
    name: "Dr. Ananya Mehta",
    role: "Chief Ayurvedic Consultant",
    description:
      "With 15+ years of experience in Ayurvedic treatments, she specializes in lifestyle management and chronic disease care.",
    image: drAnanya,
  },
  {
    name: "Dr. Rajesh Iyer",
    role: "Panchakarma Specialist",
    description:
      "Expert in Panchakarma therapies, detoxification, and holistic healing to restore balance in body and mind.",
    image: drRajesh,
  },
  {
    name: "Dr. Kavita Sharma",
    role: "Ayurvedic Nutritionist",
    description:
      "Focuses on personalized Ayurvedic diet plans to promote health, immunity, and overall wellness.",
    image: drKavita,
  },
  {
    name: "Dr. Arvind Nair",
    role: "Herbal Medicine Expert",
    description:
      "Known for prescribing effective herbal remedies for diabetes, hypertension, and metabolic disorders.",
    image: drArvind,
  },
];

function Teams() {
  return (
    <div className="teams-section">
      <h2 className="teams-title">Our Ayurvedic Experts</h2>
      <div className="teams-container">
        {teamMembers.map((member, index) => (
          <div className="team-card" key={index}>
            <img src={member.image} alt={member.name} className="team-image" />
            <h3 className="team-name">{member.name}</h3>
            <p className="team-role">{member.role}</p>
            <p className="team-description">{member.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Teams;
