
import React, { useState } from "react";
import {
  FaCalendarAlt,
  FaCar,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaClock,
  FaMapMarkerAlt,
  FaCheckCircle
} from "react-icons/fa";

function BookingAssistanceoo() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    vehicle: "",
    bookingType: "",
    date: "",
    time: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Booking Details:", formData);

    setSubmitted(true);
  };

  return (
    <div className="booking-page">

      {/* HERO SECTION */}
      <section className="booking-hero">
        <span>BENTLY CUSTOMER SERVICE</span>

        <h1>Booking Assistance</h1>

        <p>
          Let us help you arrange your next luxury vehicle
          appointment with ease and convenience.
        </p>
      </section>

      {/* BOOKING INTRO */}
      <section className="booking-intro">
        <div className="booking-intro-text">
          <span>PERSONALIZED SERVICE</span>

          <h2>Schedule Your Appointment</h2>

          <p>
            Whether you want to explore our Bentley collection,
            arrange a showroom visit, or discuss a vehicle enquiry,
            our team is ready to assist you.
          </p>

          <div className="booking-benefit">
            <FaCheckCircle />
            <p>Personalized booking assistance</p>
          </div>

          <div className="booking-benefit">
            <FaCheckCircle />
            <p>Convenient appointment scheduling</p>
          </div>

          <div className="booking-benefit">
            <FaCheckCircle />
            <p>Dedicated customer support</p>
          </div>
        </div>

        <div className="booking-intro-image">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85"
            alt="Luxury vehicle"
          />
        </div>
      </section>

      {/* BOOKING FORM */}
      <section className="booking-form-section">

        <div className="booking-heading">
          <span>MAKE AN APPOINTMENT</span>
          <h2>Book Your Visit</h2>
          <p>
            Complete the form below and our team can follow up
            to confirm your appointment.
          </p>
        </div>

        {submitted ? (
          <div className="booking-success">
            <FaCheckCircle />
            <h3>Booking Request Received!</h3>
            <p>
              Your details have been captured in this page.
              Please contact our team to confirm your appointment.
            </p>
            <button onClick={() => setSubmitted(false)}>
              Submit Another Request
            </button>
          </div>
        ) : (

          <form className="booking-form" onSubmit={handleSubmit}>

            <div className="booking-input-group">
              <label><FaUser /> Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="booking-input-group">
              <label><FaEnvelope /> Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="booking-input-group">
              <label><FaPhone /> Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="booking-input-group">
              <label><FaCar /> Preferred Bentley Model</label>
              <select
                name="vehicle"
                value={formData.vehicle}
                onChange={handleChange}
                required
              >
                <option value="">Select a vehicle</option>
                <option value="Bentley Bentayga">Bentley Bentayga</option>
                <option value="Bentley Continental GT">Bentley Continental GT</option>
                <option value="Bentley Flying Spur">Bentley Flying Spur</option>
                <option value="Bentley Mulsanne">Bentley Mulsanne</option>
                <option value="Other">Other / Not Sure Yet</option>
              </select>
            </div>

            <div className="booking-input-group">
              <label><FaCalendarAlt /> Appointment Type</label>
              <select
                name="bookingType"
                value={formData.bookingType}
                onChange={handleChange}
                required
              >
                <option value="">Select appointment type</option>
                <option value="Showroom Visit">Showroom Visit</option>
                <option value="Vehicle Viewing">Vehicle Viewing</option>
                <option value="Vehicle Enquiry">Vehicle Enquiry</option>
                <option value="Purchase Consultation">Purchase Consultation</option>
                <option value="General Assistance">General Assistance</option>
              </select>
            </div>

            <div className="booking-input-group">
              <label><FaCalendarAlt /> Preferred Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </div>

            <div className="booking-input-group">
              <label><FaClock /> Preferred Time</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />
            </div>

            <div className="booking-input-group booking-message">
              <label>Additional Information</label>
              <textarea
                name="message"
                placeholder="Tell us more about your booking..."
                value={formData.message}
                onChange={handleChange}
                rows="5"
              />
            </div>

            <button type="submit" className="booking-submit">
              Submit Booking Request
            </button>

          </form>
        )}

      </section>

      {/* CONTACT SECTION */}
      <section className="booking-contact">

        <h2>Need Booking Assistance?</h2>

        <p>
          Our customer support team is available to help
          with your appointment enquiries.
        </p>

        <div className="booking-contact-info">
          <div>
            <FaPhone />
            <h4>Call Our Team</h4>
            <p>Add your business phone number</p>
          </div>

          <div>
            <FaEnvelope />
            <h4>Email Support</h4>
            <p>Add your business email address</p>
          </div>

          <div>
            <FaMapMarkerAlt />
            <h4>Visit Our Showroom</h4>
            <p>Add your verified showroom address</p>
          </div>
        </div>

      </section>

    </div>
  );
}

export default BookingAssistanceoo;
