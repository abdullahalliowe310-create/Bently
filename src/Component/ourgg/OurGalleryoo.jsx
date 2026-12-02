
import React from "react";
import {
  FaCar,
  FaCamera,
  FaArrowRight
} from "react-icons/fa6";

const galleryImages = [
  {
    title: "Bentley Continental GT",
    category: "EXTERIOR",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "Bentley Flying Spur",
    category: "LUXURY SEDAN",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "Bentley Bentayga",
    category: "LUXURY SUV",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "Luxury Interior",
    category: "INTERIOR",
    image: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "Bentley Grand Touring",
    category: "DESIGN",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85"
  },
  {
    title: "Luxury Car Details",
    category: "CRAFTSMANSHIP",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85"
  }
];

function OurGalleryoo() {
  return (
    <div className="our-gallery">

      {/* HERO SECTION */}
      <section className="gallery-hero">
        <div className="gallery-hero-content">
          <span><FaCamera /> THE BENTLY EXPERIENCE</span>

          <h1>
            OUR <strong>GALLERY</strong>
          </h1>

          <p>
            Explore the beauty, elegance and craftsmanship
            behind the world of Bentley luxury automobiles.
          </p>

          <a href="#gallery-collection" className="gallery-btn">
            EXPLORE GALLERY <FaArrowRight />
          </a>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="gallery-intro">
        <span>CAPTURING EXCELLENCE</span>

        <h2>BEAUTY IN EVERY DETAIL</h2>

        <p>
          Discover a collection of luxury automotive designs,
          elegant interiors and remarkable details.
          Every image tells a story of craftsmanship and style.
        </p>
      </section>

      {/* GALLERY SECTION */}
      <section className="gallery-collection" id="gallery-collection">

        <div className="gallery-heading">
          <span>OUR COLLECTION</span>
          <h2>THE BENTLY VISUAL EXPERIENCE</h2>
          <p>Explore our luxury automotive gallery.</p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((item, index) => (
            <div className="gallery-card" key={index}>

              <div className="gallery-image">
                <img src={item.image} alt={item.title} />

                <div className="gallery-overlay">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                  <FaArrowRight />
                </div>
              </div>

            </div>
          ))}
        </div>

      </section>

      {/* FEATURE SECTION */}
      <section className="gallery-feature">
        <div className="gallery-feature-image">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85"
            alt="Luxury grand touring car"
          />
        </div>

        <div className="gallery-feature-content">
          <span>MORE THAN A CAR</span>

          <h2>AN EXPERIENCE OF PURE ELEGANCE</h2>

          <p>
            From distinctive exterior styling to carefully
            designed interiors, discover the details that
            make every luxury journey special.
          </p>

          <a href="/mili" className="gallery-btn">
            EXPLORE OUR CARS <FaCar />
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="gallery-cta">
        <span>DISCOVER THE WORLD OF BENTLY</span>

        <h2>EXPERIENCE LUXURY DIFFERENTLY</h2>

        <p>
          Interested in our luxury car collection?
          Get in touch with our team today.
        </p>

        <a href="/contact" className="gallery-btn">
          CONTACT US <FaArrowRight />
        </a>
      </section>

    </div>
  );
}

export default OurGalleryoo;
