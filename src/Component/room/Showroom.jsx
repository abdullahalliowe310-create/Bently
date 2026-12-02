
import React from "react";
import {
  FaCar,
  FaArrowRight,
  FaGaugeHigh,
  FaCrown,
  FaPhone
} from "react-icons/fa6";

const showroomCars = [
  {
    name: "Bentley Continental GT",
    type: "GRAND TOURER",
    description:
      "Discover refined grand touring with elegant styling and exceptional craftsmanship.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "Bentley Flying Spur",
    type: "LUXURY SEDAN",
    description:
      "A sophisticated luxury sedan created around comfort, elegance and attention to detail.",
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "Bentley Bentayga",
    type: "LUXURY SUV",
    description:
      "Experience an elegant SUV with a commanding design and luxurious interior.",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "Bentley Continental GTC",
    type: "CONVERTIBLE",
    description:
      "Enjoy open-top grand touring with distinctive design and premium comfort.",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "Bentley Bentayga EWB",
    type: "EXTENDED WHEELBASE SUV",
    description:
      "An extended-wheelbase luxury SUV focused on generous passenger comfort.",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85"
  },
  {
    name: "Bentley Flying Spur Mulliner",
    type: "MULLINER",
    description:
      "A distinctive luxury sedan showcasing exclusive design and craftsmanship.",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85"
  }
];

function Showroom() {
  return (
    <div className="showroom-page">

      {/* HERO */}
      <section className="showroom-hero">
        <div className="showroom-hero-content">
          <span><FaCrown /> THE BENTLY SHOWROOM</span>

          <h1>
            EXPLORE OUR <strong>SHOWROOM</strong>
          </h1>

          <p>
            Discover an exclusive collection of Bentley luxury
            automobiles, where elegance meets exceptional design.
          </p>

          <a href="#showroom-cars" className="showroom-btn">
            VIEW OUR CARS <FaArrowRight />
          </a>
        </div>
      </section>

      {/* INTRO */}
      <section className="showroom-intro">
        <span>WELCOME TO BENTLY</span>
        <h2>EXPERIENCE LUXURY FIRSTHAND</h2>
        <p>
          Explore our featured Bentley collection and find
          a vehicle that reflects your taste and style.
        </p>
      </section>

      {/* VEHICLES */}
      <section className="showroom-cars" id="showroom-cars">
        <div className="showroom-heading">
          <span>OUR VEHICLE COLLECTION</span>
          <h2>DISCOVER THE BENTLEY COLLECTION</h2>
          <p>Explore our featured luxury vehicles.</p>
        </div>

        <div className="showroom-grid">
          {showroomCars.map((car, index) => (
            <div className="showroom-card" key={index}>
              <div className="showroom-image">
                <img src={car.image} alt={car.name} />
                <span>{car.type}</span>
              </div>

              <div className="showroom-card-content">
                <h3>{car.name}</h3>
                <p>{car.description}</p>

                <div className="showroom-details">
                  <span><FaCar /> Bentley</span>
                  <span><FaGaugeHigh /> View specifications</span>
                </div>

                <div className="showroom-card-bottom">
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

      {/* EXPERIENCE */}
      <section className="showroom-experience">
        <div className="showroom-experience-image">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85"
            alt="Modern luxury showroom building"
          />
        </div>

        <div className="showroom-experience-content">
          <span>THE BENTLY EXPERIENCE</span>
          <h2>MORE THAN JUST A SHOWROOM</h2>
          <p>
            Discover a premium car-shopping experience.
            Our team is ready to help you explore vehicle
            availability and arrange a showroom visit.
          </p>

          <a href="/location" className="showroom-btn">
            VISIT OUR LOCATION <FaArrowRight />
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="showroom-cta">
        <span>YOUR JOURNEY STARTS HERE</span>
        <h2>FIND YOUR DREAM BENTLEY</h2>
        <p>
          Contact our team today to enquire about our
          featured luxury vehicles.
        </p>

        <a href="/contact" className="showroom-btn">
          <FaPhone /> CONTACT US
        </a>
      </section>

    </div>
  );
}

export default Showroom;
