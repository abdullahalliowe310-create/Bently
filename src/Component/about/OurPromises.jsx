
import React from "react";
import {
  FaHandshake,
  FaShieldHalved,
  FaStar,
  FaHeart,
  FaClock,
  FaGem
} from "react-icons/fa6";

const promises = [
  {
    icon: <FaHandshake />,
    title: "Honest Service",
    description:
      "We promise transparency, honesty, and professionalism in every interaction."
  },
  {
    icon: <FaShieldHalved />,
    title: "Quality Assurance",
    description:
      "We are committed to delivering quality vehicles and dependable automotive experiences."
  },
  {
    icon: <FaStar />,
    title: "Excellence Always",
    description:
      "We strive for excellence in everything we do, from our vehicles to our customer service."
  },
  {
    icon: <FaHeart />,
    title: "Customer Satisfaction",
    description:
      "Your satisfaction matters to us. We work hard to make every experience worthwhile."
  },
  {
    icon: <FaClock />,
    title: "Reliable Support",
    description:
      "We value your time and promise attentive support whenever you need assistance."
  },
  {
    icon: <FaGem />,
    title: "Luxury Experience",
    description:
      "We aim to make every interaction with BENTLY feel special, refined, and memorable."
  }
];

const OurPromises = () => {
  return (
    <section className="our-promises">
      <div className="promises-heading">
        <span>OUR COMMITMENT TO YOU</span>
        <h2>The BENTLY Promise</h2>
        <p>
          Our commitment goes beyond automobiles.
          We promise quality, trust, and excellence
          in every experience.
        </p>
      </div>

      <div className="promises-grid">
        {promises.map((promise, index) => (
          <div className="promise-card" key={index}>
            <div className="promise-icon">
              {promise.icon}
            </div>

            <h3>{promise.title}</h3>
            <p>{promise.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurPromises;
