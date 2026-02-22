import React from "react";
import "./ContactUs.css";

function ContactUs() {
  return (
    <div className="contact-page">
      <div className="contact-header">
        <h2>Contact Us</h2>
        <p>
          Have questions or need assistance with your land records?  
          Our support team is here to help you every step of the way.
        </p>
      </div>

      <div className="contact-content">
        {/* Left Side - Contact Info */}
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>
            <strong>Email:</strong> support@landlink.com
          </p>
          <p>
            <strong>Phone:</strong> +91 98765 43210
          </p>
          <p>
            <strong>Address:</strong> 2nd Floor, GreenTech Tower, Pune, Maharashtra, India
          </p>

          <div className="map-placeholder">
            <iframe
              title="LandLink Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.499184195697!2d73.85674327518272!3d18.559020982539763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c09f97d29b85%3A0x42ac6c2c3c02a307!2sPune%20Railway%20Station!5e0!3m2!1sen!2sin!4v1698740000000"
              width="100%"
              height="200"
              style={{ border: "0", borderRadius: "10px" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="contact-form">
          <h3>Send Us a Message</h3>
          <form>
            <div className="form-group">
              <input type="text" placeholder="Your Full Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Your Email Address" required />
            </div>
            <div className="form-group">
              <input type="text" placeholder="Subject" required />
            </div>
            <div className="form-group">
              <textarea placeholder="Your Message" rows="5" required></textarea>
            </div>
            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
