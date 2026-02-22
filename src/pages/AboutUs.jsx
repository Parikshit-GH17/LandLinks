import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <h1>About LandLink</h1>
        <p>
          LandLink is a trusted digital platform that simplifies land record
          management for both citizens and government authorities. Our mission
          is to make land ownership transparent, accessible, and secure through
          modern technology.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="mv-card">
          <h2>Our Mission</h2>
          <p>
            To provide citizens with an efficient, transparent, and easy-to-use
            system to access and manage their land records digitally — reducing
            manual errors, fraud, and time delays.
          </p>
        </div>

        <div className="mv-card">
          <h2>Our Vision</h2>
          <p>
            To revolutionize India’s land management system by integrating
            technology, accuracy, and trust — empowering communities through
            digitization.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose">
        <h2>Why Choose LandLink?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <i className="fa-solid fa-lock"></i>
            <h3>Secure Records</h3>
            <p>Data is encrypted and securely stored to prevent unauthorized access.</p>
          </div>

          <div className="feature-card">
            <i className="fa-solid fa-globe"></i>
            <h3>Easy Accessibility</h3>
            <p>Access your land details anytime, anywhere through our web portal.</p>
          </div>

          <div className="feature-card">
            <i className="fa-solid fa-users"></i>
            <h3>Transparency</h3>
            <p>Eliminating fraud and confusion with a transparent verification process.</p>
          </div>

          <div className="feature-card">
            <i className="fa-solid fa-headset"></i>
            <h3>24/7 Support</h3>
            <p>Our support team is available round the clock to assist you.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutUs;
