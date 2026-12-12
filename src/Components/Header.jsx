
import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <div className="fixed-header">

      <div className="top-line">
        Welcome to RK Gift Shop | Make Every Moment Special
      </div>

      <nav className="custom-header">
        <div className="header-container">

          <Link to="/" className="brand">
            <img src="/rk-logo.png" alt="RK Logo" />

            <span className="brand-name">
              <span className="brand-rk">RK</span>
              <span className="brand-gold">GIFT SHOP</span>
            </span>
          </Link>

          <div className="nav-menu">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Services</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/faqs">FAQs</Link>
            <Link to="/contact" className="contact-btn">
              Contact Us
            </Link>
          </div>

        </div>
      </nav>

    </div>
  );
}

export default Header;
