// import React from "react";
// import "./Home.css";
// import { Link } from "react-router-dom";

// function Home() {
//   return (
//     <div className="home-page">
//       {/* Hero Section */}
//       <section className="hero-section">
//         <div className="hero-content">
//           <h1 className="fade-in">
//             Welcome to <span className="highlight">LandLink</span>
//           </h1>
//           <p className="slide-up">
//             A smarter and more transparent way to manage your land records.
//             Access, verify, and transfer your property details with complete
//             trust and ease.
//           </p>
//           <div className="hero-buttons">
//             <Link to="/login" className="btn primary-btn">
//               Get Started
//             </Link>
//             <Link to="/about" className="btn secondary-btn">
//               Learn More
//             </Link>
//           </div>
//         </div>
//         <div className="hero-image zoom-in">
//           <img
//             src="https://cdn.pixabay.com/photo/2016/11/29/05/12/architecture-1867187_960_720.jpg"
//             alt="Land Records"
//           />
//         </div>
//       </section>

//       {/* About System */}
//       <section className="info-section">
//         <h2>What is LandLink?</h2>
//         <p>
//           LandLink is a digital platform that simplifies the process of land
//           record management for citizens and government bodies. From ownership
//           verification to property transfers — we make everything transparent,
//           secure, and fast.
//         </p>
//         <div className="info-grid">
//           <div className="info-card fade-up">
//             <i className="fa-solid fa-database"></i>
//             <h3>Centralized Database</h3>
//             <p>
//               Access accurate land data directly from verified government
//               sources.
//             </p>
//           </div>

//           <div className="info-card fade-up">
//             <i className="fa-solid fa-shield-halved"></i>
//             <h3>Secure & Transparent</h3>
//             <p>
//               Every record is encrypted to ensure privacy and prevent data
//               manipulation.
//             </p>
//           </div>

//           <div className="info-card fade-up">
//             <i className="fa-solid fa-bolt"></i>
//             <h3>Fast & Reliable</h3>
//             <p>
//               Access and verify land ownership within seconds using our digital
//               platform.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* How It Works Section */}
//       <section className="how-it-works">
//         <h2>How It Works</h2>
//         <div className="steps">
//           <div className="step-card slide-up">
//             <span className="step-number">1</span>
//             <h3>Register or Log In</h3>
//             <p>Create your secure account to access and manage your land data.</p>
//           </div>

//           <div className="step-card slide-up">
//             <span className="step-number">2</span>
//             <h3>Search Land Records</h3>
//             <p>
//               Find ownership details, property maps, and mutation records in one
//               place.
//             </p>
//           </div>

//           <div className="step-card slide-up">
//             <span className="step-number">3</span>
//             <h3>Verify or Transfer</h3>
//             <p>
//               Use our digital verification and ownership transfer tools to
//               complete your process easily.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="cta-section fade-in">
//         <h2>Start Managing Your Land Digitally Today</h2>
//         <p>
//           Join thousands of citizens who’ve made land ownership and verification
//           simple with LandLink.
//         </p>
//         <Link to="/signup" className="btn primary-btn">
//           Sign Up Now
//         </Link>
//       </section>
//     </div>
//   );
// }

// export default Home;
import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      {/* ---------- Hero Section ---------- */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Digital <span className="highlight">Land Records</span> Made Simple
          </h1>
          <p className="hero-subtitle">
            Manage, Verify, and Access land ownership data securely and transparently.
          </p>
          <div className="hero-buttons">
            <Link to="/signup" className="btn primary-btn">
              Get Started
            </Link>
            <Link to="/about" className="btn secondary-btn">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Features Section ---------- */}
      <section className="features-section">
        <h2 className="section-title">Why Choose LandLink?</h2>
        <div className="features-container">
          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/4221/4221645.png" alt="secure" />
            <h3>Secure Records</h3>
            <p>Your land data is stored safely with advanced encryption and secure access.</p>
          </div>

          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/1008/1008965.png" alt="easy access" />
            <h3>Easy Access</h3>
            <p>Access your land details from anywhere, anytime — just a few clicks away.</p>
          </div>

          <div className="feature-card">
            <img src="https://cdn-icons-png.flaticon.com/512/942/942748.png" alt="transparency" />
            <h3>Transparency</h3>
            <p>Every transaction is logged, verified, and visible — ensuring complete trust.</p>
          </div>
        </div>
      </section>

      {/* ---------- CTA Section ---------- */}
      <section className="cta-section">
        <h2>Start Managing Your Land Records Digitally</h2>
        <p>Join LandLink today and make your property management effortless and secure.</p>
        <Link to="/signup" className="btn cta-btn">
          Create Free Account
        </Link>
      </section>
    </div>
  );
}

export default Home;
