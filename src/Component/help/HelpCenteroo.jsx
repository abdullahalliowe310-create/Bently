
import React, { useState } from "react";
import {
  FaCar,
  FaCreditCard,
  FaUser,
  FaTools,
  FaHeadset,
  FaChevronDown,
  FaEnvelope,
  FaPhone,
  FaSearch
} from "react-icons/fa";

const faqs = [
  {
    question: "How can I purchase a Bentley vehicle?",
    answer:
      "Browse our vehicle collection, select your preferred model, and contact our sales team for availability and pricing."
  },
  {
    question: "Can I book a showroom appointment?",
    answer:
      "Yes. Contact our support team to arrange a showroom visit at a convenient time."
  },
  {
    question: "How do I request vehicle pricing?",
    answer:
      "Visit the Vehicle Price page and submit an enquiry for the model you are interested in."
  },
  {
    question: "Can I get assistance after purchasing a vehicle?",
    answer:
      "You can contact our support team for assistance with your vehicle-related enquiries and available services."
  },
  {
    question: "How do I update my account details?",
    answer:
      "Visit the My Account page to view your profile. Account editing will require a connected account system."
  },
  {
    question: "How can I contact BENTLY?",
    answer:
      "Use the contact form on our Contact page or reach out through the contact details listed there."
  }
];

function HelpCenteroo() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [search, setSearch] = useState("");

  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );

  const categories = [
    {
      icon: <FaCar />,
      title: "Vehicle Information",
      description: "Explore vehicle models and specifications."
    },
    {
      icon: <FaCreditCard />,
      title: "Pricing & Enquiries",
      description: "Get help with vehicle prices and enquiries."
    },
    {
      icon: <FaUser />,
      title: "Account Support",
      description: "Find help with your BENTLY account."
    },
    {
      icon: <FaTools />,
      title: "Services",
      description: "Learn about our available vehicle services."
    }
  ];

  return (
    <div className="help-page">
      <section className="help-hero">
        <span className="help-label">BENTLY CUSTOMER CARE</span>
        <h1>How Can We Help You?</h1>
        <p>
          Find answers, explore support topics, and get assistance
          with your luxury vehicle enquiries.
        </p>

        <div className="help-search">
          <FaSearch />
          <input
            type="text"
            placeholder="Search for help..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      <section className="help-categories">
        <div className="help-heading">
          <span>SUPPORT</span>
          <h2>Browse Help Topics</h2>
          <p>Choose a category to find the assistance you need.</p>
        </div>

        <div className="help-category-grid">
          {categories.map((category, index) => (
            <div className="help-category-card" key={index}>
              <div className="help-category-icon">
                {category.icon}
              </div>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="help-faq">
        <div className="help-heading">
          <span>QUESTIONS & ANSWERS</span>
          <h2>Frequently Asked Questions</h2>
          <p>Quick answers to common questions about BENTLY.</p>
        </div>

        <div className="faq-list">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <div className="faq-item" key={index}>
                <button
                  className="faq-question"
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? null : index)
                  }
                >
                  {faq.question}
                  <FaChevronDown
                    className={
                      activeFaq === index ? "faq-arrow rotate" : "faq-arrow"
                    }
                  />
                </button>

                {activeFaq === index && (
                  <p className="faq-answer">{faq.answer}</p>
                )}
              </div>
            ))
          ) : (
            <p className="no-faq">
              No matching questions found. Try another search.
            </p>
          )}
        </div>
      </section>

      <section className="help-contact">
        <div>
          <FaHeadset className="help-contact-icon" />
          <span>WE ARE HERE TO HELP</span>
          <h2>Still Need Assistance?</h2>
          <p>
            Our support team is ready to help with your questions
            and enquiries.
          </p>
        </div>

        <div className="help-contact-buttons">
          <a href="/contact" className="help-contact-btn">
            Contact Support
          </a>
          <a href="mailto:your-email@example.com" className="help-email-btn">
            <FaEnvelope /> Email Us
          </a>
        </div>
      </section>
    </div>
  );
}

export default HelpCenteroo;
