
import React from "react";

import {
  FaCar,
  FaGaugeHigh,
  FaGasPump,
  FaArrowRight,
  FaCircleCheck,
  FaPhone,
  FaTag
} from "react-icons/fa6";



const vehicles = [
  {
    id: 1,
    name: "BENTLY Luxury Sedan",
    category: "LUXURY SEDAN",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=1000",
    price: "Contact for Price",
    year: "2026",
    transmission: "Automatic",
    fuel: "Petrol",
    description: "Experience elegance, comfort, and sophisticated design."
  },
  {
    id: 2,
    name: "BENTLY Premium SUV",
    category: "LUXURY SUV",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1000",
    price: "Contact for Price",
    year: "2026",
    transmission: "Automatic",
    fuel: "Petrol",
    description: "Discover space, comfort, versatility, and premium styling."
  },
  {
    id: 3,
    name: "BENTLY Sport Coupe",
    category: "SPORTS CAR",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000",
    price: "Contact for Price",
    year: "2026",
    transmission: "Automatic",
    fuel: "Petrol",
    description: "Enjoy bold styling and performance-inspired design."
  },
  {
    id: 4,
    name: "BENTLY Executive Sedan",
    category: "EXECUTIVE CLASS",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1000",
    price: "Contact for Price",
    year: "2026",
    transmission: "Automatic",
    fuel: "Petrol",
    description: "A refined automobile for lovers of sophistication."
  },
  {
    id: 5,
    name: "BENTLY Luxury Crossover",
    category: "CROSSOVER",
    image: "https://images.unsplash.com/photo-151 SUV",
    price: "Contact for Price",
    year: "2026",
    transmission: "Automatic",
    fuel: "Petrol",
    description: "Enjoy stylish design and everyday convenience."
  },
  {
    id: 6,
    name: "BENTLY Premium Edition",
    category: "PREMIUM COLLECTION",
    image: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=1000",
    price: "Contact for Price",
    year: "2026",
    transmission: "Automatic",
    fuel: "Petrol",
    description: "Explore premium automotive design and elegant details."
  }
];


const VehiclePrice = () => {
  return (
    <section className="vehicle-price-page">

      {/* HERO SECTION - BLACK */}

      <div className="price-hero">

        <div className="price-hero-content">

          <span>DISCOVER OUR VEHICLE COLLECTION</span>

          <h1>
            Find Your Perfect
            <span> Luxury Vehicle</span>
          </h1>

          <p>
            Explore the BENTLY vehicle collection and discover
            automobiles that combine elegance, comfort,
            innovation, and outstanding performance.

            Find the vehicle that matches your lifestyle
            and contact our team for pricing information.
          </p>

          <a href="#vehicle-collection" className="price-hero-btn">
            Explore Vehicle Prices
            <FaArrowRight />
          </a>

          <div className="price-hero-benefits">

            <div>
              <FaCircleCheck />
              <span>Premium Selection</span>
            </div>

            <div>
              <FaCircleCheck />
              <span>Quality Vehicles</span>
            </div>

            <div>
              <FaCircleCheck />
              <span>Customer Assistance</span>
            </div>

          </div>

        </div>

        <div className="price-hero-image">

          <img
            src="/images/vehicle-price-hero.jpg"
            alt="Luxury automobile collection"
          />

          <div className="price-image-label">
            <span>THE BENTLY COLLECTION</span>
            <h3>Luxury Without Limits</h3>
          </div>

        </div>

      </div>


      {/* VEHICLE COLLECTION - WHITE */}

      <div className="vehicle-collection" id="vehicle-collection">

        <div className="collection-heading">

          <span>EXPLORE OUR COLLECTION</span>

          <h2>
            Our Vehicles <span>& Prices</span>
          </h2>

          <p>
            Browse our collection of premium automobiles.
            Select a vehicle to learn more about its features
            and request its current price.
          </p>

        </div>


        <div className="vehicle-price-grid">

          {vehicles.map((vehicle) => (

            <div className="vehicle-price-card" key={vehicle.id}>

              <div className="vehicle-card-image">

                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                />

                <span className="vehicle-category">
                  {vehicle.category}
                </span>

              </div>


              <div className="vehicle-card-content">

                <h3>{vehicle.name}</h3>

                <p className="vehicle-description">
                  {vehicle.description}
                </p>

                <div className="vehicle-details">

                  <div>
                    <FaGaugeHigh />
                    <span>{vehicle.year} Model</span>
                  </div>

                  <div>
                    <FaCar />
                    <span>{vehicle.transmission}</span>
                  </div>

                  <div>
                    <FaGasPump />
                    <span>{vehicle.fuel}</span>
                  </div>

                </div>


                <div className="vehicle-price-bottom">

                  <div className="vehicle-price">

                    <span>VEHICLE PRICE</span>

                    <h4>{vehicle.price}</h4>

                  </div>

                  <a
                    href="/contact"
                    className="vehicle-price-btn"
                  >
                    Enquire
                    <FaArrowRight />
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>


      {/* PRICE INFORMATION - BLACK */}

      <div className="price-information">

        <div className="price-info-content">

          <span>TRANSPARENT PRICING</span>

          <h2>
            The Right Vehicle,
            <span> The Right Value</span>
          </h2>

          <p>
            At BENTLY, we believe choosing your next
            automobile should be a smooth and informed
            experience.

            Our team is available to provide vehicle
            information, pricing details, and assistance
            to help you make the right decision.
          </p>

          <div className="price-info-list">

            <div>
              <FaCircleCheck />
              <span>Get current vehicle pricing</span>
            </div>

            <div>
              <FaCircleCheck />
              <span>Ask about available vehicle models</span>
            </div>

            <div>
              <FaCircleCheck />
              <span>Receive assistance with your selection</span>
            </div>

            <div>
              <FaCircleCheck />
              <span>Make informed purchasing decisions</span>
            </div>

          </div>

          <a href="/contact" className="price-contact-btn">
            Request A Price Quote
            <FaArrowRight />
          </a>

        </div>

        <div className="price-info-icon">
          <FaTag />
          <h3>Premium Vehicles</h3>
          <p>
            Quality, elegance, and value in every selection.
          </p>
        </div>

      </div>


      {/* FINAL SECTION - WHITE */}

      <div className="vehicle-price-cta">

        <span>YOUR NEXT VEHICLE IS WAITING</span>

        <h2>
          Ready To Find Your
          <span> Dream Car?</span>
        </h2>

        <p>
          Let BENTLY help you explore our collection
          and find a vehicle that suits your preferences.
          Contact our team today for pricing and enquiries.
        </p>

        <div className="price-cta-buttons">

          <a href="/contact" className="price-cta-main">
            Contact Us
            <FaArrowRight />
          </a>

          <a href="tel:+2340000000000" className="price-cta-outline">
            <FaPhone />
            Call Our Team
          </a>

        </div>

      </div>

    </section>
  );
};

export default VehiclePrice;
