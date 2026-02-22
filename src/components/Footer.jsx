// import React from "react";
// import "./Footer.css";

// function Footer() {
//   return (
//     <footer className="footer">
//       <div className="footer-container">
//         <div className="footer-logo">
//           <h2>LandLink</h2>
//           <p>Empowering transparent and secure land record management.</p>
//         </div>

//         <div className="footer-links">
//           <h4>Quick Links</h4>
//           <ul>
//             <li><a href="/">Home</a></li>
//             <li><a href="/about">About Us</a></li>
//             <li><a href="/agents">Agents</a></li>
//             <li><a href="/contact">Contact</a></li>
//           </ul>
//         </div>

//         <div className="footer-contact">
//           <h4>Contact Info</h4>
//           <p>Email: support@landlink.com</p>
//           <p>Phone: +91 98765 43210</p>
//           <p>Address: Pune, Maharashtra, India</p>
//         </div>
//       </div>

//       <div className="footer-bottom">
//         <p>
//           © {new Date().getFullYear()} <strong>LandLink</strong> — All Rights Reserved |
//           <a href="#" className="footer-privacy"> Privacy Policy</a>
//         </p>
//       </div>
//     </footer>
//   );
// }

// export default Footer;
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* ----------- Brand Section ----------- */}
        <div className="footer-section brand">
          <h2 className="footer-logo">LandLink</h2>
          <p className="footer-tagline">
            Empowering transparent and secure land record management for everyone.
          </p>
        </div>

        {/* ----------- Quick Links ----------- */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/agents">Agents</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* ----------- Support ----------- */}
        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Sign Up</Link></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms & Conditions</a></li>
          </ul>
        </div>

        {/* ----------- Contact Info ----------- */}
        <div className="footer-section contact">
          <h3>Contact</h3>
          <p>📍 Pune, Maharashtra, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ support@landlink.in</p>
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-linkedin"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} LandLink. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
