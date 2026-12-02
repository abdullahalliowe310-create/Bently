
import React from "react";

import {
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaClock,
  FaArrowRight,
  FaPaperPlane,
  FaCar,
  FaHeadset,
  FaInstagram,
  FaFacebookF
} from "react-icons/fa6";


const Contactoo = () => {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting BENTLY! We will get back to you.");
  };

  return (
    <section className="contact-page">

      {/* HERO SECTION - BLACK */}

      <div className="contact-hero">

        <div className="contact-hero-content">

          <span className="contact-subtitle">
            WE ARE HERE FOR YOU
          </span>

          <h1>
            Get In <span>Touch</span>
            With BENTLY
          </h1>

          <p>
            Have questions about our vehicles, services,
            or automotive experiences? We would love to
            hear from you. Get in touch with our team and
            let us help you find exactly what you need.
          </p>

          <a href="#contact-information" className="contact-hero-btn">
            Contact Our Team
            <FaArrowRight />
          </a>

        </div>

        <div className="contact-hero-image">

          <img
            src="/public/Wallpaper.jpg"
            alt="Luxury BENTLY automobile"
          />

          <div className="contact-image-text">
            <span>THE BENTLY EXPERIENCE</span>
            <h3>We Value Your Connection</h3>
          </div>

        </div>

      </div>


      {/* CONTACT INFORMATION - WHITE */}

      <div className="contact-information" id="contact-information">

        <div className="contact-info-heading">

          <span>CONNECT WITH US</span>

          <h2>
            We'd Love To <span>Hear From You</span>
          </h2>

          <p>
            Our team is ready to assist you with enquiries,
            vehicle information, and any questions about
            the BENTLY experience.
          </p>

        </div>

        <div className="contact-info-grid">

          <div className="contact-info-card">

            <div className="contact-info-icon">
              <FaPhone />
            </div>

            <h3>Call Us</h3>

            <p>
              Speak with our team for enquiries
              and assistance.
            </p>

            <a href="tel:+2340000000000">
              +234 000 000 0000
            </a>

          </div>


          <div className="contact-info-card">

            <div className="contact-info-icon">
              <FaEnvelope />
            </div>

            <h3>Email Us</h3>

            <p>
              Send us an email and we will
              respond to your enquiry.
            </p>

            <a href="mailto:info@bently.com">
              info@bently.com
            </a>

          </div>


          <div className="contact-info-card">

            <div className="contact-info-icon">
              <FaLocationDot />
            </div>

            <h3>Our Location</h3>

            <p>
              Visit our office or showroom
              for more information.
            </p>

            <span>Our Business Address</span>

          </div>


          <div className="contact-info-card">

            <div className="contact-info-icon">
              <FaClock />
            </div>

            <h3>Working Hours</h3>

            <p>
              We are available to attend to
              your enquiries during business hours.
            </p>

            <span>Monday - Saturday</span>

          </div>

        </div>

      </div>


      {/* CONTACT FORM - BLACK */}

      <div className="contact-form-section">

        <div className="contact-form-intro">

          <span>LET'S START A CONVERSATION</span>

          <h2>
            Send Us A <span>Message</span>
          </h2>

          <p>
            Fill out the form below and tell us how
            we can assist you. We look forward to
            hearing from you.
          </p>

          <div className="contact-form-benefits">

            <div>
              <FaHeadset />
              <span>Dedicated Customer Support</span>
            </div>

            <div>
              <FaCar />
              <span>Automotive Enquiries</span>
            </div>

            <div>
              <FaEnvelope />
              <span>Direct Communication</span>
            </div>

          </div>

        </div>


        <form className="contact-form" onSubmit={handleSubmit}>

          <div className="contact-input-row">

            <div className="contact-input-group">
              <label htmlFor="contact-name">
                Full Name
              </label>

              <input
                type="text"
                id="contact-name"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="contact-input-group">
              <label htmlFor="contact-email">
                Email Address
              </label>

              <input
                type="email"
                id="contact-email"
                placeholder="Enter your email"
                required
              />
            </div>

          </div>


          <div className="contact-input-row">

            <div className="contact-input-group">
              <label htmlFor="contact-phone">
                Phone Number
              </label>

              <input
                type="tel"
                id="contact-phone"
                placeholder="Enter your phone number"
              />
            </div>

            <div className="contact-input-group">
              <label htmlFor="contact-subject">
                Subject
              </label>

              <select id="contact-subject" required defaultValue="">
                <option value="" disabled>
                  Select an enquiry
                </option>

                <option value="vehicle-sales">
                  Vehicle Sales
                </option>

                <option value="vehicle-information">
                  Vehicle Information
                </option>

                <option value="services">
                  Our Services
                </option>

                <option value="general">
                  General Enquiry
                </option>
              </select>
            </div>

          </div>


          <div className="contact-input-group">
            <label htmlFor="contact-message">
              Your Message
            </label>

            <textarea
              id="contact-message"
              rows="6"
              placeholder="Write your message here..."
              required
            ></textarea>
          </div>


          <button type="submit" className="contact-submit-btn">
            Send Message
            <FaPaperPlane />
          </button>

        </form>

      </div>


      {/* FINAL SECTION - WHITE */}

      <div className="contact-final">

        <span>YOUR AUTOMOTIVE JOURNEY STARTS HERE</span>

        <h2>
          Let's Make Your
          <span> Next Move Extraordinary</span>
        </h2>

        <p>
          At BENTLY, every great experience begins
          with a conversation. Connect with us today
          and discover more about what we offer.
        </p>

        <div className="contact-socials">

          <a href="/https://www.facebook.com/filmoneng/" aria-label="Instagram">
            <FaInstagram />
          </a>

          <a href="/https://www.facebook.com/filmoneng/" target="-blank" aria-label="Facebook">
            <FaFacebookF />
          </a>

          <a href="/https://www.facebook.com/filmoneng/" aria-label="Email">
            <FaEnvelope />
          </a>

        </div>

        <a href="/about" className="contact-final-btn">
          Discover BENTLY
          <FaArrowRight />
        </a>

      </div>

    </section>
  );
};

export default Contactoo;
