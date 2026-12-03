
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Footer.jsx";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email address!");
      return;
    }

    alert("Thank you for subscribing to RK Gift Shop!");
    setEmail("");
  };

  return (
    <footer className="rk-footer">
      {/* Newsletter Section */}
      <div className="footer-newsletter">
        <div>
          <span className="footer-small-title">A LITTLE GIFT FOR YOU</span>
          <h2>Make Every Moment Special!</h2>
          <p>
            Subscribe to our newsletter for lovely gifts, special offers
            and exciting updates.
          </p>
        </div>

        <form onSubmit={handleSubscribe} className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Subscribe ✨</button>
        </form>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="footer-about">
          <h2 className="footer-logo">
            RK <span>Gift Shop</span>
          </h2>

          <p>
            Every gift tells a story. Discover beautiful gifts and
            thoughtful surprises to make your loved ones smile.
          </p>

          <div className="footer-social">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest</a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/products">Our Products</Link>
          <Link to="/services">Services</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contacts">Contact Us</Link>
        </div>

        <div className="footer-links">
          <h3>Customer Care</h3>
          <Link to="/faqs">FAQs</Link>
          <Link to="/contacts">Help & Support</Link>
          <Link to="/products">Gift Collections</Link>
          <Link to="/contacts">Feedback</Link>
        </div>

        <div className="footer-contact">
          <h3>Get In Touch</h3>
          <p>📍 Vadodara, Gujarat, India</p>
          <p>✉️ hello@giftora.com</p>
          <p>🎁 Gifts made with love</p>
          <p>💬 We're happy to help you!</p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} RK Gift Shop. All Rights Reserved.</p>
        <p>Made with 💗 for your special moments.</p>
      </div>
    </footer>
  );
}

export default Footer;
