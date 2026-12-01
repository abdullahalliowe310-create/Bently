
import React from "react";
import {
  FaCar,
  FaScrewdriverWrench,
  FaMagnifyingGlass,
  FaPalette,
  FaHandshake,
  FaHeadset,
  FaArrowRight,
  FaCircleCheck,
  FaShieldHalved
} from "react-icons/fa6";


const services = [
  {
    icon: <FaCar />,
    number: "01",
    title: "Luxury Vehicle Sales",
    description:
      "Discover an exceptional selection of luxury automobiles carefully presented for customers who appreciate quality, comfort, and sophisticated design.",
    features: [
      "Premium vehicle collection",
      "Professional buying assistance",
      "Vehicle selection guidance"
    ]
  },
  {
    icon: <FaScrewdriverWrench />,
    number: "02",
    title: "Vehicle Maintenance",
    description:
      "Keep your automobile performing at its best with professional maintenance solutions designed to support reliability and long-term performance.",
    features: [
      "Routine maintenance",
      "General servicing",
      "Vehicle care guidance"
    ]
  },
  {
    icon: <FaMagnifyingGlass />,
    number: "03",
    title: "Vehicle Inspection",
    description:
      "Make informed automotive decisions with detailed vehicle assessments and professional inspection support.",
    features: [
      "Vehicle condition checks",
      "Quality assessment",
      "Inspection assistance"
    ]
  },
  {
    icon: <FaPalette />,
    number: "04",
    title: "Car Customization",
    description:
      "Give your vehicle a distinctive identity with customization options that reflect your personal taste and style.",
    features: [
      "Interior styling options",
      "Exterior enhancement ideas",
      "Personalized design guidance"
    ]
  },
  {
    icon: <FaHandshake />,
    number: "05",
    title: "Trade-In Assistance",
    description:
      "Explore convenient vehicle exchange opportunities with professional guidance throughout the trade-in process.",
    features: [
      "Vehicle evaluation support",
      "Trade-in guidance",
      "Upgrade assistance"
    ]
  },
  {
    icon: <FaHeadset />,
    number: "06",
    title: "Customer Support",
    description:
      "Our commitment to customers continues beyond the showroom with helpful guidance and dedicated assistance.",
    features: [
      "Customer enquiries",
      "Purchase assistance",
      "Ongoing customer guidance"
    ]
  }
];

const Servicesoo = () => {
  return (
    <section className="services-page">

      {/* HERO SECTION */}
      <div className="services-hero">

        <div className="services-hero-content">

          <span className="services-subtitle">
            EXCELLENCE IN EVERY DETAIL
          </span>

          <h1>
            Our Services,
            <span> Your Satisfaction</span>
          </h1>

          <p>
            At BENTLY, we believe that an exceptional
            automotive experience goes beyond owning
            a beautiful vehicle. From vehicle selection
            to professional assistance, we are committed
            to making every experience worthwhile.
          </p>

          <div className="services-hero-buttons">
            <a href="/contact" className="services-main-btn">
              Get In Touch
              <FaArrowRight />
            </a>

            <a href="#service-list" className="services-second-btn">
              Explore Services
            </a>
          </div>

          <div className="services-trust">
            <div>
              <FaCircleCheck />
              <span>Quality Service</span>
            </div>

            <div>
              <FaCircleCheck />
              <span>Customer Focus</span>
            </div>

            <div>
              <FaCircleCheck />
              <span>Professional Care</span>
            </div>
          </div>

        </div>

        <div className="services-hero-image">
          <img
            src="/public/Radiant.png"
            alt="Luxury automobile"
          />

          <div className="services-image-caption">
            <span>THE BENTLY EXPERIENCE</span>
            <h3>Beyond Expectations</h3>
          </div>
        </div>

      </div>

      {/* SERVICES INTRODUCTION */}
      <div className="services-intro" id="service-list">

        <span>WHAT WE OFFER</span>

        <h2>
          Explore Our <span>Services</span>
        </h2>

        <p>
          Discover automotive solutions created around
          quality, convenience, performance, and customer
          satisfaction. We aim to make every step of your
          automotive journey exceptional.
        </p>

      </div>

      {/* SERVICE CARDS */}
      <div className="services-grid">

        {services.map((service) => (
          <div className="service-card" key={service.number}>

            <div className="service-card-top">
              <div className="service-icon">
                {service.icon}
              </div>

              <span className="service-number">
                {service.number}
              </span>
            </div>

            <h3>{service.title}</h3>

            <p className="service-description">
              {service.description}
            </p>

            <div className="service-divider"></div>

            <ul>
              {service.features.map((feature, index) => (
                <li key={index}>
                  <FaCircleCheck />
                  {feature}
                </li>
              ))}
            </ul>

            <a href="/contact" className="service-link">
              Learn More
              <FaArrowRight />
            </a>

          </div>
        ))}

      </div>

      {/* WHY OUR SERVICES */}
      <div className="services-quality">

        <div className="quality-icon">
          <FaShieldHalved />
        </div>

        <div className="quality-content">
          <span>THE BENTLY STANDARD</span>

          <h2>
            Quality Is at the Heart of Everything We Do
          </h2>

          <p>
            We are committed to creating an automotive
            experience built on professionalism, attention
            to detail, customer confidence, and a passion
            for excellence.
          </p>
        </div>

        <a href="/about" className="quality-btn">
          About BENTLY
          <FaArrowRight />
        </a>

      </div>

      {/* FINAL CALL TO ACTION */}
      <div className="services-cta">

        <span>LET US HELP YOU</span>

        <h2>
          Ready to Experience
          <span> BENTLY?</span>
        </h2>

        <p>
          Whether you are exploring our vehicles or need
          professional automotive assistance, we are ready
          to help you find the right solution.
        </p>

        <a href="/contact" className="services-main-btn">
          Contact Our Team
          <FaArrowRight />
        </a>

      </div>

    </section>
  );
};

export default Servicesoo;
