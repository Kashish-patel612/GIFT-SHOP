
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="rk-footer">
      <div className="container py-5">
        <div className="row g-4">

          {/* ABOUT */}
          <div className="col-md-5">
            <h2 className="fw-bold">
              <span className="text-warning">RK</span> GIFT SHOP 🎁
            </h2>

            <p>
              Make every moment special with beautiful gifts for
              birthdays, anniversaries, weddings and every celebration.
            </p>

            <div className="footer-social">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                <i className="bi bi-instagram"></i> Instagram
              </a>

              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                <i className="bi bi-facebook"></i> Facebook
              </a>

              <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">
                <i className="bi bi-pinterest"></i> Pinterest
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="col-md-3">
            <h5 className="text-warning fw-bold">Quick Links</h5>

            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/products">Products</Link>
              <Link to="/services">Services</Link>
              <Link to="/gallery">Gallery</Link>
              <Link to="/faqs">FAQs</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>

          {/* CONTACT */}
          <div className="col-md-4">
            <h5 className="text-warning fw-bold">Contact Us</h5>

            <p><i className="bi bi-geo-alt-fill"></i> Vadoodara, Gujarat, India</p>
            <p><i className="bi bi-envelope-fill"></i> rkgiftshop625@gmail.com</p>
            <p><i className="bi bi-gift-fill"></i> Gifts Made With Love</p>
          </div>

        </div>
      </div>

      <div className="footer-bottom text-center py-3">
        © 2026 RK Gift Shop. All Rights Reserved. ❤️
      </div>
    </footer>
  );
}

export default Footer;
