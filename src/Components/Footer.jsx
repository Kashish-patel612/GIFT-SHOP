
import React from "react";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaYoutube,
  FaXTwitter
} from "react-icons/fa6";

import "./Footer.css";

function Footer() {
  return (
    <footer className="rk-footer">

      <div className="rk-footer-container">

        {/* Brand and Logo */}
        <div className="rk-footer-brand">

          <div className="rk-footer-logo">
            <img
              src="/rk-logo.png"
              alt="RK Gift Shop Logo"
            />

            <h2>
              RK <span>GIFT SHOP</span>
            </h2>
          </div>

          <p>
            Make every occasion special with beautiful
            gifts and unforgettable memories.
          </p>

          {/* Social Media */}
          <h3 className="social-heading">Follow Us</h3>

          <div className="rk-social-icons">

            <a href="https://www.instagram.com/"
              target="_blank" rel="noreferrer"
              aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="https://www.facebook.com/"
              target="_blank" rel="noreferrer"
              aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="https://wa.me/"
              target="_blank" rel="noreferrer"
              aria-label="WhatsApp">
              <FaWhatsapp />
            </a>

            <a href="https://www.youtube.com/"
              target="_blank" rel="noreferrer"
              aria-label="YouTube">
              <FaYoutube />
            </a>

            <a href="https://x.com/"
              target="_blank" rel="noreferrer"
              aria-label="Twitter">
              <FaXTwitter />
            </a>

          </div>
        </div>

        {/* Quick Links */}
        <div className="rk-footer-links">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/gallery">Gallery</Link>
        </div>

        {/* Customer Support */}
        <div className="rk-footer-links">
          <h3>Customer Support</h3>

          <Link to="/faqs">FAQs</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* Contact Information */}
        <div className="rk-footer-contact">
          <h3>Contact Information</h3>

          <p>📍 Vadodara - 390009</p>
          <p>📧 rkgiftshop625@gmail.com</p>
          <p>📞 +91 9099477984</p>
        </div>

      </div>

      {/* Copyright */}
      <div className="rk-footer-bottom">

        <p>
          © {new Date().getFullYear()} RK GIFT SHOP.
          All Rights Reserved.
        </p>

        <p>
          Made with ❤️ for Every Special Moment
        </p>

      </div>

    </footer>
  );
}

export default Footer;
