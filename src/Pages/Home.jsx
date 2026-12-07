import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section
      className="min-vh-100 d-flex align-items-center py-5"
      style={{ background: 'linear-gradient(135deg, #fdeef4 0%, #f9dce8 100%)' }}
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <span
              className="badge rounded-pill bg-white px-3 py-2 mb-3 shadow-sm"
              style={{ color: '#c83e6b' }}
            >
              🎁 WELCOME TO RK GIFT SHOP
            </span>

            <h1 className="display-4 fw-bold mb-3" style={{ color: '#4a2532' }}>
              Gifts That Make <br />
              <span style={{ color: '#c83e6b' }}>Moments Magical!</span>
            </h1>

            <p className="text-muted mb-4">
              Discover beautiful gifts for birthdays, anniversaries, weddings and every celebration.
              Share happiness with gifts made with love.
            </p>

            {/* Buttons */}
            <div className="d-flex gap-3 mb-4">
              <Link
                to="/explore"
                className="btn text-white rounded-pill px-4 py-2 fw-semibold"
                style={{ background: 'linear-gradient(90deg, #d84b7a 0%, #c03966 100%)' }}
              >
                Explore Gifts →
              </Link>

              {/* Navigates to Contact Component */}
              <Link
                to="/contact"
                className="btn rounded-pill px-4 py-2 fw-semibold"
                style={{ border: '1.5px solid #c03966', color: '#4a2532' }}
              >
                Contact Us
              </Link>
            </div>

            {/* Stats Row */}
            <div className="d-flex gap-5 pt-2">
              <div>
                <h4 className="fw-bold mb-0" style={{ color: '#c83e6b' }}>100+</h4>
                <small className="text-muted">Gift Ideas</small>
              </div>
              <div>
                <h4 className="fw-bold mb-0" style={{ color: '#c83e6b' }}>50+</h4>
                <small className="text-muted">Happy Moments</small>
              </div>
              <div>
                <h4 className="fw-bold mb-0" style={{ color: '#c83e6b' }}>24/7</h4>
                <small className="text-muted">Love & Care</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
