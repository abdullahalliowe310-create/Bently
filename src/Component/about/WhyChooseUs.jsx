
import React from "react";
import {
  FaCar,
  FaAward,
  FaShieldHalved,
  FaHeadset,
  FaGaugeHigh,
  FaGem
} from "react-icons/fa6";

const features = [
  {
    icon: <FaCar />,
    title: "Luxury Collection",
    description:
      "Explore an exclusive collection of vehicles designed for comfort, elegance, and style."
  },
  {
    icon: <FaAward />,
    title: "Premium Quality",
    description:
      "We are committed to quality, excellence, and delivering outstanding automotive experiences."
  },
  {
    icon: <FaShieldHalved />,
    title: "Trust & Reliability",
    description:
      "We put customer confidence first through transparency, reliability, and professional service."
  },
  {
    icon: <FaHeadset />,
    title: "Customer Support",
    description:
      "Our team is dedicated to helping you make confident decisions and enjoy a smooth experience."
  },
  {
    icon: <FaGaugeHigh />,
    title: "Performance",
    description:
      "Discover vehicles that bring together impressive performance and modern engineering."
  },
  {
    icon: <FaGem />,
    title: "Elegance & Innovation",
    description:
      "Experience modern automotive design combined with innovative features and timeless elegance."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="why-choose">
      <div className="why-heading">
        <span>THE BENTLY DIFFERENCE</span>
        <h2>Why Choose BENTLY?</h2>
        <p>
          More than just cars, we deliver quality,
          confidence, luxury, and unforgettable experiences.
        </p>
      </div>

      <div className="why-grid">
        {features.map((feature, index) => (
          <div className="why-card" key={index}>
            <div className="why-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
