import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg rk-navbar sticky-top">
      <div className="container">

        {/* Logo and Shop Name */}
        <Link className="navbar-brand rk-brand" to="/">
          <span className="rk-logo">🎁</span>
          <span className="rk-name">
            RK <span>GIFT SHOP</span>
          </span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#rkNavbar"
          aria-controls="rkNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="rkNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/products">Products</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/services">Services</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/gallery">Gallery</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/faqs">FAQs</Link>
            </li>

            <li className="nav-item ms-lg-3">
              <Link className="btn rk-contact-btn" to="/contacts">
                Contact Us ♡
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;s