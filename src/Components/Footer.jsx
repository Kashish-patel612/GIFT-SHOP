
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="rk-footer">
      <div className="container py-5">
        <div className="row g-4">

          {/* Shop Information */}
          <div className="col-lg-4 col-md-6">
            <h2 className="footer-logo">
              <span>RK</span> Gift Shop
            </h2>
            <p className="footer-text">
              Make every moment special with beautiful gifts.
              Find unique surprises for birthdays, anniversaries,
              weddings and every celebration.
            </p>

            <div className="footer-social">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
              <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">Customer Support</h5>
            <ul className="footer-links">
              <li><Link to="/faqs">FAQs</Link></li>
              <li><Link to="/testimonials">Testimonials</Link></li>
              <li><Link to="/contacts">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">Get In Touch</h5>
            <p className="footer-contact">
              <strong>Address:</strong><br />
              Vadodara, Gujarat, India 
            </p>
            <p className="footer-contact">
              <strong>Email:</strong><br />
              rkgiftshop625@gmail.com
            </p>
            <p className="footer-contact">
              <strong>Phone:</strong><br />
              +91 79841174140
            </p>
          </div>

        </div>

        <hr className="footer-line" />

        {/* Bottom Footer */}
        <div className="row align-items-center text-center">
          <div className="col-md-6">
            <p className="copyright">
              © {new Date().getFullYear()} RK Gift Shop. All Rights Reserved.
            </p>
          </div>

          <div className="col-md-6">
            <p className="footer-love">
              Made with ♥ for your special moments
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
