
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer-section text-white pt-5 pb-3">
      <div className="container">
        <div className="row">

          <div className="col-md-4 mb-4">
            <h3 className="text-warning">RK Gift Shop 🎁</h3>
            <p>
              Make every moment special with beautiful gifts.
              Spread love and happiness.
            </p>
          </div>

          <div className="col-md-2 mb-4">
            <h5>Quick Links</h5>
            <Link to="/" className="footer-link">Home</Link>
            <Link to="/about" className="footer-link">About</Link>
            <Link to="/products" className="footer-link">Products</Link>
            <Link to="/gallery" className="footer-link">Gallery</Link>
            <Link to="/contacts" className="footer-link">Contact</Link>
          </div>

          <div className="col-md-3 mb-4">
            <h5>Our Services</h5>
            <p>Birthday Gifts</p>
            <p>Anniversary Gifts</p>
            <p>Gift Hampers</p>
            <p>Gift Wrapping</p>
          </div>

          <div className="col-md-3 mb-4">
            <h5>Contact Us</h5>
            <p>hello@giftora.com</p>
            <p>+91 98765 43210</p>
            <p>Vadodara, Gujarat</p>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 RK Gift Shop. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;
