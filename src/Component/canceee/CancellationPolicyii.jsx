
import React, { useState } from "react";
import {
  FaCalendarTimes,
  FaClock,
  FaUndo,
  FaFileAlt,
  FaQuestionCircle,
  FaChevronDown,
  FaEnvelope,
  FaPhone,
  FaInfoCircle
} from "react-icons/fa";

function CancellationPolicyii() {
  const [activeIndex, setActiveIndex] = useState(null);

  const cancellationFAQs = [
    {
      question: "How can I cancel my booking?",
      answer:
        "You can request a cancellation by contacting our customer support team through the Contact page. Please provide your booking details."
    },
    {
      question: "Can I reschedule my appointment instead?",
      answer:
        "Yes. Contact our team with your preferred new date and time. Rescheduling is subject to appointment availability."
    },
    {
      question: "Will I receive a refund after cancelling?",
      answer:
        "Any refund eligibility depends on the type of booking, whether a payment was made, and the applicable terms agreed upon at the time of booking."
    },
    {
      question: "Can I cancel on the day of my appointment?",
      answer:
        "Please contact our team as soon as possible if you need to cancel on the day of your appointment. Any applicable conditions will depend on your booking terms."
    },
    {
      question: "What happens if I miss my appointment?",
      answer:
        "If you cannot attend your appointment, contact our team to discuss available rescheduling options."
    },
    {
      question: "How will I know my cancellation is confirmed?",
      answer:
        "Our team should provide confirmation through the contact details associated with your booking."
    }
  ];

  return (
    <div className="cancellation-page">

      {/* HERO */}
      <section className="cancellation-hero">
        <span>BENTLY CUSTOMER INFORMATION</span>

        <h1>Cancellation Policy</h1>

        <p>
          Clear information about appointment cancellations,
          rescheduling requests, and applicable booking terms.
        </p>
      </section>

      {/* INTRO */}
      <section className="cancellation-intro">
        <div className="cancellation-intro-icon">
          <FaFileAlt />
        </div>

        <div>
          <span>OUR POLICY</span>
          <h2>Understanding Our Cancellation Terms</h2>

          <p>
            At BENTLY, we understand that plans can change.
            This policy explains how customers can request
            appointment cancellations or rescheduling and
            how applicable payment terms are handled.
          </p>
        </div>
      </section>

      {/* POLICY CARDS */}
      <section className="cancellation-rules">
        <div className="cancellation-heading">
          <span>IMPORTANT INFORMATION</span>
          <h2>Our Cancellation Guidelines</h2>
          <p>
            Please review the following information before
            submitting a cancellation request.
          </p>
        </div>

        <div className="cancellation-grid">

          <div className="cancellation-card">
            <FaCalendarTimes />
            <h3>Booking Cancellation</h3>
            <p>
              Customers can request to cancel an appointment
              by contacting our customer support team.
            </p>
          </div>

          <div className="cancellation-card">
            <FaClock />
            <h3>Advance Notice</h3>
            <p>
              We encourage customers to notify us as early
              as possible when they need to cancel.
            </p>
          </div>

          <div className="cancellation-card">
            <FaUndo />
            <h3>Refund Information</h3>
            <p>
              Refund eligibility depends on the payment
              made and the specific terms of the booking.
            </p>
          </div>

          <div className="cancellation-card">
            <FaCalendarTimes />
            <h3>Rescheduling</h3>
            <p>
              Customers may request a different appointment
              date or time, subject to availability.
            </p>
          </div>

        </div>
      </section>

      {/* POLICY DETAILS */}
      <section className="cancellation-details">
        <div className="cancellation-heading">
          <span>POLICY DETAILS</span>
          <h2>Cancellation Terms</h2>
        </div>

        <div className="cancellation-detail-item">
          <h3>01. Appointment Cancellation</h3>
          <p>
            To cancel an appointment, contact BENTLY through
            our official customer support channels. Include
            your name, booking reference if available, and
            appointment details.
          </p>
        </div>

        <div className="cancellation-detail-item">
          <h3>02. Rescheduling Requests</h3>
          <p>
            Customers who wish to change their appointment
            should contact our team. New appointment dates
            are subject to availability and confirmation.
          </p>
        </div>

        <div className="cancellation-detail-item">
          <h3>03. Refund Conditions</h3>
          <p>
            Where a booking involves payment, refund conditions
            will be determined by the agreed booking terms and
            applicable consumer protection requirements.
          </p>
        </div>

        <div className="cancellation-detail-item">
          <h3>04. Missed Appointments</h3>
          <p>
            Customers who miss an appointment should contact
            our support team to discuss whether another
            appointment can be arranged.
          </p>
        </div>

        <div className="cancellation-detail-item">
          <h3>05. Cancellation Confirmation</h3>
          <p>
            A cancellation request should not be considered
            confirmed until BENTLY has acknowledged it through
            an appropriate communication channel.
          </p>
        </div>

        <div className="cancellation-detail-item">
          <h3>06. Policy Updates</h3>
          <p>
            BENTLY may update this policy when necessary.
            Customers should review the current terms before
            making a booking.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="cancellation-faq">
        <div className="cancellation-heading">
          <span>NEED CLARIFICATION?</span>
          <h2>Cancellation FAQs</h2>
        </div>

        <div className="cancellation-faq-list">

          {cancellationFAQs.map((faq, index) => (
            <div
              className="cancellation-faq-item"
              key={index}
            >
              <button
                onClick={() =>
                  setActiveIndex(
                    activeIndex === index ? null : index
                  )
                }
              >
                {faq.question}

                <FaChevronDown
                  className={
                    activeIndex === index
                      ? "cancel-arrow rotate"
                      : "cancel-arrow"
                  }
                />
              </button>

              {activeIndex === index && (
                <p>{faq.answer}</p>
              )}
            </div>
          ))}

        </div>
      </section>

      {/* CONTACT */}
      <section className="cancellation-contact">
        <FaInfoCircle className="cancel-contact-icon" />

        <h2>Need Help With a Cancellation?</h2>

        <p>
          If you have questions about your booking or need
          assistance with a cancellation, contact our team.
        </p>

        <a href="/contact" className="cancel-contact-button">
          Contact Support
        </a>

        <div className="cancel-contact-details">
          <span><FaEnvelope /> Use our Contact page for email support</span>
          <span><FaPhone /> Use our Contact page for phone support</span>
        </div>
      </section>

    </div>
  );
}

export default CancellationPolicyii;
