
import React from "react";
import { Link } from "react-router-dom";
import "./CTA.css";

function CTA() {
  return (
    <section className="rk-cta-section">
      <div className="container">
        <div className="row align-items-center g-4">

          {/* Left Content */}
          <div className="col-lg-7">
            <span className="cta-badge">
              ✨ SPECIAL GIFT COLLECTION
            </span>

            <h2 className="cta-title">
              Make Every Moment
              <span> More Special!</span>
            </h2>

            <p className="cta-description">
              Find the perfect gift for your loved ones.
              From beautiful birthday surprises to romantic
              anniversary gifts, make every celebration unforgettable.
            </p>

            <div className="cta-offer">
              <span>🎁</span>
              Special Gifts for Your Special People!
            </div>

            <div className="cta-buttons">
              <Link to="/products" className="btn cta-shop-btn">
                Shop Now <span>→</span>
              </Link>

              <Link to="/contacts" className="btn cta-contact-btn">
                Contact Us
              </Link>
            </div>

            <div className="cta-features">
              <span>✓ Unique Gifts</span>
              <span>✓ Beautiful Packaging</span>
              <span>✓ Made With Love</span>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-lg-5 text-center">
            <div className="cta-image-box">
              <div className="cta-circle"></div>

              <img
                src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800"
                alt="Beautiful wrapped gift boxes"
                className="cta-image"
              />

              <div className="cta-floating-card">
                <span>💝</span>
                <div>
                  <strong>Spread Happiness</strong>
                  <small>One Gift at a Time</small>
                </div>
              </div>

              <div className="cta-star">✦</div>
              <div className="cta-heart">♡</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default CTA;
