
import React from "react";
import {
  FaLocationDot,
  FaClock,
  FaPhone,
  FaEnvelope,
  FaMap,
  FaArrowRight
} from "react-icons/fa6";

function Bentlyuu() {
  return (
    <div className="bently-location">

      <section className="location-hero">
        <div className="location-hero-content">
          <span> <FaLocationDot /> FIND BENTLY </span>
          <h1>VISIT OUR <strong>LOCATION</strong></h1>
          <p>
            Experience luxury and discover exceptional Bentley vehicles
            at our Lagos location.
          </p>
          <a href="#location-details" className="location-btn">
            FIND US <FaArrowRight />
          </a>
        </div>
      </section>

      <section className="location-intro">
        <span>OUR LOCATION</span>
        <h2>WELCOME TO BENTLY LAGOS</h2>
        <p>
          We look forward to welcoming you. Contact our team to arrange
          a visit and enquire about our luxury vehicle collection.
        </p>
      </section>

      <section className="location-details" id="location-details">
        <div className="location-info">
          <span className="location-label">VISIT US</span>
          <h2>OUR LAGOS SHOWROOM</h2>

          <div className="location-item">
            <FaLocationDot />
            <div>
              <h3>Address</h3>
              <p>Insert your exact dealership address, Lagos, Nigeria.</p>
            </div>
          </div>

          <div className="location-item">
            <FaClock />
            <div>
              <h3>Opening Hours</h3>
              <p>Monday – Saturday: 9:00 AM – 6:00 PM</p>
              <p>Sunday: By Appointment</p>
            </div>
          </div>

          <div className="location-item">
            <FaPhone />
            <div>
              <h3>Phone</h3>
              <p>+234 000 000 0000</p>
            </div>
          </div>

          <div className="location-item">
            <FaEnvelope />
            <div>
              <h3>Email</h3>
              <p>info@bently.com</p>
            </div>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Lagos%2C+Nigeria"
            target="_blank"
            rel="noreferrer"
            className="location-btn"
          >
            <FaMap /> VIEW ON GOOGLE MAPS
          </a>
        </div>

        <div className="location-image">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85"
            alt="Modern building in a city"
          />
        </div>
      </section>

      <section className="location-cta">
        <span>YOUR LUXURY EXPERIENCE STARTS HERE</span>
        <h2>WE LOOK FORWARD TO SEEING YOU</h2>
        <p>Get in touch with our team to arrange your visit.</p>
        <a href="/contact" className="location-btn">
          CONTACT BENTLY <FaArrowRight />
        </a>
      </section>

    </div>
  );
}

export default Bentlyuu;
