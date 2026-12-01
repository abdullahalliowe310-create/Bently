
import React from "react";
import { FaBullseye, FaEye } from "react-icons/fa6";

const MissionVision = () => {
  return (
    <section className="mission-vision">
      <div className="mv-heading">
        <span>OUR PURPOSE</span>
        <h2>Mission & Vision</h2>
        <p>
          Driving excellence through innovation, luxury,
          and exceptional automotive experiences.
        </p>
      </div>

      <div className="mv-container">
        <div className="mv-card">
          <div className="mv-icon">
            <FaBullseye />
          </div>
          <h3>Our Mission</h3>
          <p>
            Our mission at BENTLY is to deliver exceptional
            automotive experiences by combining luxury,
            performance, innovation, and outstanding quality.
            We are committed to exceeding expectations and
            making every journey remarkable.
          </p>
        </div>

        <div className="mv-card">
          <div className="mv-icon">
            <FaEye />
          </div>
          <h3>Our Vision</h3>
          <p>
            Our vision is to become a trusted name in the
            automotive industry, recognized for timeless
            elegance, advanced technology, and excellence.
            We aim to shape the future of driving through
            innovation and customer satisfaction.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
