
import React from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaHeart,
  FaCar,
  FaClipboardList,
  FaGear,
  FaRightFromBracket,
  FaArrowRight
} from "react-icons/fa6";

function MyAccountoo() {
  return (
    <div className="my-account">

      {/* HERO */}
      <section className="account-hero">
        <div>
          <span> <FaUser /> BENTLY CUSTOMER PORTAL </span>
          <h1>MY <strong>ACCOUNT</strong></h1>
          <p>
            Welcome to your personal BENTLY account.
            Manage your details and explore your luxury car interests.
          </p>
        </div>
      </section>

      {/* ACCOUNT CONTENT */}
      <section className="account-container">

        <div className="account-sidebar">
          <div className="account-avatar">
            <FaUser />
          </div>

          <h2>Welcome Back!</h2>
          <p>BENTLY Customer</p>

          <div className="account-menu">
            <a href="#profile"><FaUser /> My Profile</a>
            <a href="#enquiries"><FaClipboardList /> My Enquiries</a>
            <a href="#favourites"><FaHeart /> My Favourites</a>
            <a href="#settings"><FaGear /> Settings</a>
          </div>

          <button className="account-logout">
            <FaRightFromBracket /> Log Out
          </button>
        </div>

        <div className="account-main">

          {/* PROFILE */}
          <div className="account-section" id="profile">
            <span className="account-label">PERSONAL INFORMATION</span>
            <h2>My Profile</h2>

            <div className="account-profile-grid">
              <div>
                <label>Full Name</label>
                <p>Your Full Name</p>
              </div>

              <div>
                <label>Email Address</label>
                <p><FaEnvelope /> your@email.com</p>
              </div>

              <div>
                <label>Phone Number</label>
                <p><FaPhone /> +234 914 241 4897</p>
              </div>

              <div>
                <label>Account Type</label>
                <p>Premium Customer</p>
              </div>
            </div>

            <button className="account-edit">
              EDIT PROFILE <FaArrowRight />
            </button>
          </div>

          {/* ENQUIRIES */}
          <div className="account-section" id="enquiries">
            <span className="account-label">YOUR ACTIVITY</span>
            <h2>My Enquiries</h2>

            <div className="account-empty">
              <FaClipboardList />
              <h3>No Enquiries Yet</h3>
              <p>
                Your vehicle enquiries will appear here
                when you contact our team.
              </p>
            </div>
          </div>

          {/* FAVOURITES */}
          <div className="account-section" id="favourites">
            <span className="account-label">SAVED VEHICLES</span>
            <h2>My Favourite Cars</h2>

            <div className="account-empty">
              <FaHeart />
              <h3>No Favourite Cars</h3>
              <p>
                Save your favourite Bentley vehicles
                to find them easily later.
              </p>
            </div>

            <a href="/showroom" className="account-browse">
              EXPLORE SHOWROOM <FaArrowRight />
            </a>
          </div>

          {/* SETTINGS */}
          <div className="account-section" id="settings">
            <span className="account-label">ACCOUNT PREFERENCES</span>
            <h2>Account Settings</h2>

            <p className="account-setting-text">
              Manage your personal information and account preferences.
            </p>

            <button className="account-edit">
              MANAGE SETTINGS <FaArrowRight />
            </button>
          </div>

        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="account-footer">
        <h2>WELCOME TO THE WORLD OF BENTLY</h2>
        <p>Luxury, elegance and exceptional experiences.</p>
        <a href="/contact">CONTACT OUR TEAM <FaArrowRight /></a>
      </section>

    </div>
  );
}

export default MyAccountoo;
