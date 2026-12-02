
import React, { useState } from "react";

import {
  FaChevronDown,
  FaSearch,
  FaQuestionCircle
} from "react-icons/fa";

const faqData = [
  {
    question: "What is BENTLY?",
    answer:
      "BENTLY is a luxury car platform where customers can explore Bentley vehicle models, view information, and make enquiries."
  },
  {
    question: "Which vehicles are available on BENTLY?",
    answer:
      "Our collection focuses exclusively on Bentley vehicles, featuring different models and luxury vehicle options."
  },
  {
    question: "How can I purchase a vehicle?",
    answer:
      "Browse our Luxury Cars page, select your preferred vehicle, and contact our team to make a purchase enquiry."
  },
  {
    question: "How can I find out the price of a vehicle?",
    answer:
      "Visit our Vehicle Price page and submit an enquiry about your preferred model."
  },
  {
    question: "Can I book a showroom appointment?",
    answer:
      "Yes. Contact our team to enquire about arranging a showroom visit."
  },
  {
    question: "Where is the BENTLY showroom located?",
    answer:
      "Visit our BENTLY Location page for location information and contact details."
  },
  {
    question: "Can I save my favourite vehicles?",
    answer:
      "You can use the My Account section to view saved vehicles if the favourites feature has been connected."
  },
  {
    question: "Does BENTLY offer vehicle delivery?",
    answer:
      "Contact our team to enquire about available delivery arrangements."
  },
  {
    question: "How can I contact customer support?",
    answer:
      "Visit our Contact page to find the available support contact options."
  },
  {
    question: "Can I get help choosing a Bentley model?",
    answer:
      "Yes. Contact our team with your preferences, and we can help you explore the available models."
  },
  {
    question: "Can I update my account information?",
    answer:
      "Visit the My Account page. Account changes depend on the website's account functionality."
  },
  {
    question: "What should I do if I have a complaint?",
    answer:
      "Contact our customer support team with details of your concern so it can be reviewed."
  },
  {
    question: "Are the vehicles brand new or pre-owned?",
    answer:
      "Vehicle condition and availability should be confirmed with our sales team for each listing."
  },
  {
    question: "Can I request more pictures of a vehicle?",
    answer:
      "Yes. Contact our team and specify the vehicle you would like to see."
  },
  {
    question: "How do I get updates about my enquiry?",
    answer:
      "Use the contact details you provided when making your enquiry to follow up with our team."
  }
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFAQs = faqData.filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="faq-section">

      <div className="faq-header">
        <span className="faq-subtitle">BENTLY CUSTOMER SUPPORT</span>

        <h2>Frequently Asked Questions</h2>

        <p>
          Everything you need to know about our luxury vehicles,
          services, showroom and customer support.
        </p>

        <div className="faq-search">
          <FaSearch className="faq-search-icon" />

          <input
            type="text"
            placeholder="Search for a question..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setActiveIndex(null);
            }}
          />
        </div>
      </div>

      <div className="faq-content">

        <div className="faq-intro">
          <FaQuestionCircle className="faq-intro-icon" />

          <div>
            <h3>How Can We Help You?</h3>
            <p>
              Find quick answers to the most common questions
              about BENTLY.
            </p>
          </div>
        </div>

        <div className="faq-list">

          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq, index) => (
              <div
                className={`faq-item ${
                  activeIndex === index ? "active" : ""
                }`}
                key={index}
              >
                <button
                  className="faq-question"
                  onClick={() =>
                    setActiveIndex(
                      activeIndex === index ? null : index
                    )
                  }
                >
                  <span>{faq.question}</span>

                  <FaChevronDown
                    className={`faq-arrow ${
                      activeIndex === index ? "rotated" : ""
                    }`}
                  />
                </button>

                {activeIndex === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="faq-empty">
              <FaSearch />
              <p>No questions found. Try another search.</p>
            </div>
          )}

        </div>

        <div className="faq-bottom">
          <h3>Still Have Questions?</h3>

          <p>
            Our team is ready to assist you with any additional enquiries.
          </p>

          <a href="/contact" className="faq-contact-btn">
            Contact Our Team
          </a>
        </div>

      </div>
    </section>
  );
}

export default FAQ;
