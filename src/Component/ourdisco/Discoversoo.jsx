
import React from "react";
import {
  FaArrowRight,
  FaCar,
  FaGaugeHigh,
  FaGem,
  FaShieldHalved,
  FaStar,
  FaCrown,
  FaRoad,
  FaCircleCheck
} from "react-icons/fa6";


const Discoversoo = () => {
  return (
    <section className="discover">

      {/* HERO SECTION */}
      <div className="discover-hero">

        <div className="discover-content">

          <span className="discover-subtitle">
            WELCOME TO THE WORLD OF BENTLY
          </span>

          <h1>
            Discover a New Level of
            <span> Luxury & Performance</span>
          </h1>

          <p>
            Welcome to BENTLY, where automotive excellence
            meets timeless elegance. We bring together
            sophisticated design, modern innovation, and
            exceptional performance to create remarkable
            automotive experiences.
          </p>

          <p>
            Every detail represents our commitment to quality,
            comfort, and style. Discover a collection that
            celebrates the art of driving and the beauty
            of extraordinary automobiles.
          </p>

          <div className="discover-buttons">
            <a href="/cars" className="discover-btn">
              Explore Our Collection
              <FaArrowRight />
            </a>

            <a href="/contact" className="discover-outline-btn">
              Contact Us
            </a>
          </div>

          <div className="discover-mini-info">
            <div>
              <FaCircleCheck />
              <span>Premium Quality</span>
            </div>

            <div>
              <FaCircleCheck />
              <span>Exceptional Service</span>
            </div>

            <div>
              <FaCircleCheck />
              <span>Luxury Experience</span>
            </div>
          </div>

        </div>

        <div className="discover-image">
          <img
            src="/public/Radiant.png"
            alt="Luxury BENTLY automobile"
          />

          <div className="image-label">
            <span>THE ART OF DRIVING</span>
            <h3>Beyond Ordinary</h3>
          </div>
        </div>

      </div>

      {/* FEATURES SECTION */}
      <div className="discover-features-section">

        <div className="features-heading">
          <span>EXPLORE THE DIFFERENCE</span>
          <h2>What Makes BENTLY Special?</h2>
          <p>
            We believe that a remarkable automotive experience
            is built on quality, innovation, comfort, and trust.
          </p>
        </div>

        <div className="discover-features">

          <div className="discover-feature">
            <FaCar />
            <h3>Luxury Collection</h3>
            <p>
              Discover vehicles that combine beautiful design,
              comfort, and sophistication.
            </p>
          </div>

          <div className="discover-feature">
            <FaGaugeHigh />
            <h3>Outstanding Performance</h3>
            <p>
              Explore automotive engineering that celebrates
              power, precision, and smooth performance.
            </p>
          </div>

          <div className="discover-feature">
            <FaGem />
            <h3>Elegant Design</h3>
            <p>
              Experience carefully crafted details and
              beautiful automotive styling.
            </p>
          </div>

          <div className="discover-feature">
            <FaShieldHalved />
            <h3>Trust & Confidence</h3>
            <p>
              We prioritize transparency, reliability,
              and customer satisfaction.
            </p>
          </div>

          <div className="discover-feature">
            <FaStar />
            <h3>Premium Experience</h3>
            <p>
              Enjoy an experience built around quality,
              attention to detail, and excellence.
            </p>
          </div>

          <div className="discover-feature">
            <FaCrown />
            <h3>Exclusive Style</h3>
            <p>
              Celebrate individuality with vehicles
              that make a lasting impression.
            </p>
          </div>

        </div>

      </div>

      {/* STATISTICS SECTION */}
      <div className="discover-stats">

        <div className="stat-item">
          <FaCar />
          <h2>Luxury</h2>
          <p>Our Automotive Passion</p>
        </div>

        <div className="stat-item">
          <FaRoad />
          <h2>Excellence</h2>
          <p>Our Driving Standard</p>
        </div>

        <div className="stat-item">
          <FaGem />
          <h2>Innovation</h2>
          <p>Our Commitment to Progress</p>
        </div>

        <div className="stat-item">
          <FaStar />
          <h2>Quality</h2>
          <p>Our Promise to Customers</p>
        </div>

      </div>

      {/* FINAL CALL TO ACTION */}
      <div className="discover-bottom">

        <span>YOUR JOURNEY STARTS HERE</span>

        <h2>
          Experience the World of
          <span> BENTLY</span>
        </h2>

        <p>
          Discover exceptional automobiles and experience
          a world where luxury, elegance, and innovation
          come together.
        </p>

        <a href="/miki" className="discover-btn">
          Discover Our Cars
          <FaArrowRight />
        </a>

      </div>

    </section>
  );
};

export default Discoversoo;
