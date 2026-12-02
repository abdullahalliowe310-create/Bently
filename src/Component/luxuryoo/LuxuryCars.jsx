
import React from "react";
import {
  FaCar,
  FaGaugeHigh,
  FaGasPump,
  FaArrowRight,
  FaCrown
} from "react-icons/fa6";


const luxuryCars = [
  {
    name: "Bentley Continental GT",
    category: "GRAND TOURER",
    year: "2026",
    speed: "Automatic",
    fuel: "Petrol",
    description:
      "A beautifully crafted grand tourer combining elegance, comfort and impressive performance.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "Bentley Flying Spur",
    category: "LUXURY SEDAN",
    year: "2026",
    speed: "Automatic",
    fuel: "Hybrid",
    description:
      "A luxurious sedan designed around refined comfort, craftsmanship and modern technology.",
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "Bentley Bentayga",
    category: "LUXURY SUV",
    year: "2026",
    speed: "Automatic",
    fuel: "Petrol",
    description:
      "An elegant luxury SUV offering a commanding presence and exceptional interior comfort.",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "Bentley Continental GTC",
    category: "LUXURY CONVERTIBLE",
    year: "2026",
    speed: "Automatic",
    fuel: "Hybrid",
    description:
      "Open-top grand touring with sophisticated design and beautifully finished details.",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "Bentley Bentayga EWB",
    category: "EXTENDED WHEELBASE SUV",
    year: "2026",
    speed: "Automatic",
    fuel: "Petrol",
    description:
      "Extra spacious luxury with an emphasis on passenger comfort and elegant craftsmanship.",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "Bentley Flying Spur Mulliner",
    category: "MULLINER COLLECTION",
    year: "2026",
    speed: "Automatic",
    fuel: "Hybrid",
    description:
      "A distinctive Flying Spur featuring exclusive Mulliner-inspired luxury details.",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85"
  }
];


function LuxuryCars() {
  return (
    <div className="luxury-page">

      <section className="luxury-hero">
        <div className="luxury-hero-content">
          <span className="luxury-subtitle">
            <FaCrown /> THE ART OF LUXURY
          </span>

          <h1>
            DISCOVER <span>TRUE LUXURY</span>
          </h1>

          <p>
            Explore an exclusive collection of luxury vehicles
            selected for elegance, comfort and exceptional style.
          </p>

          <a href="#luxury-collection" className="luxury-btn">
            EXPLORE COLLECTION <FaArrowRight />
          </a>
        </div>
      </section>

      <section className="luxury-intro">
        <span className="luxury-gold-text">BENTLY COLLECTION</span>
        <h2>DRIVE THE EXTRAORDINARY</h2>
        <p>
          Discover premium vehicles that bring together beautiful
          design, advanced technology and unforgettable comfort.
        </p>
      </section>

      <section className="luxury-collection" id="luxury-collection">
        <div className="luxury-section-heading">
          <span>OUR PREMIUM SELECTION</span>
          <h2>THE LUXURY COLLECTION</h2>
        </div>

        <div className="luxury-grid">
          {luxuryCars.map((car, index) => (
            <div className="luxury-card" key={index}>
              <div className="luxury-image">
                <img src={car.image} alt={car.name} />
                <span className="luxury-tag">{car.category}</span>
              </div>

              <div className="luxury-card-content">
                <h3>{car.name}</h3>
                <p>{car.description}</p>

                <div className="luxury-specs">
                  <span><FaCar /> {car.year}</span>
                  <span><FaGaugeHigh /> {car.speed}</span>
                  <span><FaGasPump /> {car.fuel}</span>
                </div>

                <div className="luxury-card-bottom">
                  <strong>PRICE ON REQUEST</strong>
                  <a href="/contact">
                    ENQUIRE <FaArrowRight />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="luxury-cta">
        <span>YOUR NEXT LUXURY EXPERIENCE</span>
        <h2>FIND THE CAR THAT DEFINES YOU</h2>
        <p>
          Contact our team to enquire about available luxury vehicles.
        </p>
        <a href="/contact" className="luxury-btn">
          CONTACT US <FaArrowRight />
        </a>
      </section>

    </div>
  );
}

export default LuxuryCars;
