
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("Thank you for joining RK Gift Shop! 💗");
    setEmail("");
  };

  return (
    <footer className="rk-footer">

      {/* Newsletter Section */}
      <div className="footer-newsletter">
        <div className="newsletter-text">
          <span>✨ A SPECIAL SURPRISE FOR YOU</span>
          <h2>Stay Connected With Love!</h2>
          <p>
            Get exclusive offers, new arrivals and beautiful gifting ideas.
          </p>
        </div>

        <form onSubmit={handleSubscribe} className="newsletter-box">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Subscribe →</button>
        </form>
      </div>

      {/* Main Footer */}
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <img src="/rk-logo.png" alt="RK Gift Shop Logo" />

          <h2>RK <span>Gift Shop</span></h2>

          <p>
            Beautiful gifts, wonderful memories!
            Make every celebration extra special with
            our unique and thoughtful gifts.
          </p>

          <div className="footer-social">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">IG</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">FB</a>
            <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">PI</a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">YT</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/products">Our Products</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/testimonials">Testimonials</Link>
        </div>

        {/* Customer Support */}
        <div className="footer-column">
          <h3>Customer Care</h3>
          <Link to="/faqs">FAQs</Link>
          <Link to="/contacts">Contact Us</Link>
          <Link to="/contacts">Order Support</Link>
          <Link to="/contacts">Feedback</Link>
        </div>

        {/* Contact Details */}
        <div className="footer-column footer-contact">
          <h3>Get In Touch</h3>
          <p>📍 Vadodara, Gujarat, India</p>
          <p>✉️ rkgiftshop23@gmail.com</p>
          <p>🎁 Gifts made with love</p>
          <p>💬 We're happy to help!</p>
        </div>

      </div>

      {/* Gift Message */}
      <div className="footer-gift-message">
        <span>🎀</span>
        <p>It's not just a gift, it's a memory wrapped with love!</p>
        <span>🎁</span>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} RK Gift Shop. All Rights Reserved.
        </p>

        <p>Designed with 💗 for beautiful moments.</p>

        <div className="footer-payment">
          <span>💳</span>
          <span>UPI</span>
          <span>COD</span>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
