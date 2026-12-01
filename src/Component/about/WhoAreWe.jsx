
import React from "react";
import {
  FaCar,
  FaGem,
  FaAward,
  FaArrowRight,
  FaGaugeHigh
} from "react-icons/fa6";

const WhoWeAre = () => {
  return (
    <section className="about-section">
      <div className="about-container">

        <div className="about-header">
          <span>WELCOME TO BENTLY</span>
          <h2>WHO WE ARE</h2>
          <div className="about-line"></div>
          <p>Driven by Excellence. Defined by Luxury.</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>
              More Than Just Cars.
              <span> It's a Lifestyle.</span>
            </h3>

            <p>
              BENTLY is an automotive brand built around
              luxury, performance, innovation and timeless
              elegance. We believe that a car is more than
              just a means of transportation; it is an
              expression of personality, ambition and style.
            </p>

            <p>
              Our passion for automobiles inspires us to
              celebrate exceptional design, advanced
              technology and outstanding driving experiences.
              We are dedicated to bringing together everything
              that makes the world of luxury cars remarkable.
            </p>

            <p>
              At BENTLY, we believe every journey should be
              extraordinary. Our vision is to inspire a
              passion for automotive excellence and redefine
              the way people experience luxury on the road.
            </p>

            <a href="/mili" className="about-btn">
              EXPLORE OUR CARS <FaArrowRight />
            </a>
          </div>

          <div className="about-features">

            <div className="about-card">
              <FaCar />
              <h4>Automotive Excellence</h4>
              <p>
                Celebrating exceptional vehicles,
                design and engineering.
              </p>
            </div>

            <div className="about-card">
              <FaGem />
              <h4>Luxury & Elegance</h4>
              <p>
                A passion for sophistication,
                comfort and timeless style.
              </p>
            </div>

            <div className="about-card">
              <FaGaugeHigh />
              <h4>Performance & Innovation</h4>
              <p>
                Appreciating technology,
                performance and innovation.
              </p>
            </div>

            <div className="about-card">
              <FaAward />
              <h4>Quality & Excellence</h4>
              <p>
                Committed to celebrating
                quality in every detail.
              </p>
            </div>

          </div>
        </div>

        <div className="about-footer">
          BENTLY — EXPERIENCE THE ART OF DRIVING.
        </div>

      </div>
    </section>
  );
};

export default WhoWeAre;
