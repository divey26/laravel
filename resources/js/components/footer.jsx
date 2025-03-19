/* eslint-disable react/jsx-no-undef */
import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import "../../css/footer.css"; // Import the CSS file
import imgSrc from './images/fimg.png'; 
const Footer = () => {
  return (
    <footer className="footer">
      {/* Get in Touch Section */}
      <div className="footer-section">
        <h3>Get in Touch</h3>
        <p>123 Street, Colombo, Sri Lanka</p>
        <p> +123-456-7890</p>
        <p>info@example.com</p>

      <div className="social-icons">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
          <FaFacebook className="icon" />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
          <FaTwitter className="icon" />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
          <FaInstagram className="icon" />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
          <FaLinkedin className="icon" />
        </a>
      </div>

    </div>

      {/* Quick Links Section */}
      <div className="footer-section">
        <h3>Quick Links</h3>
        <ul>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Contact Us</a></li>
          <li><a href="#">Our Services</a></li>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms & Conditions</a></li>
        </ul>
      </div>

      {/* Photo Gallery Section */}
      <div className="footer-section">
        <h3>Photo Gallery</h3>
        <div className="photo-gallery">
          {[...Array(6)].map((_, index) => (
            <img key={index} src={imgSrc} alt="Gallery" />
          ))}
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="footer-section newsletter">
        <h3>Newsletter</h3>
        <p>Dolor amet sit justo amet elitr clita ipsum elitr est.</p>
        <input type="text" placeholder="Your email" />
        <button>Sign Up</button>
      </div>
    </footer>
  );
};

export default Footer;