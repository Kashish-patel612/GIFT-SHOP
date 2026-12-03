
import React from "react";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="gift-cta">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT CONTENT */}

          <div className="col-lg-7 cta-content">

            <span className="cta-badge">
              🎀 SPECIAL MOMENTS, SPECIAL GIFTS
            </span>

            <h2>
              Make Your Loved Ones
              <span> Smile With Love! 💗</span>
            </h2>

            <p>
              Every gift tells a beautiful story.
              Find something special for birthdays,
              anniversaries and every happy occasion.
            </p>

            <div className="cta-buttons">

              <Link to="/products" className="cta-shop-btn">
                Shop Now →
              </Link>

              <Link to="/contacts" className="cta-contact-btn">
                Contact Us
              </Link>

            </div>

            <div className="cta-features">
              <span>🎁 Unique Gifts</span>
              <span>💝 Lovely Packaging</span>
              <span>❤️ Made With Love</span>
            </div>

          </div>

          {/* RIGHT IMAGE */}

          <div className="col-lg-5 text-center">

            <div className="cta-image-box">

              <img
                src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800"
                alt="Beautiful pink gift box"
                className="cta-image"
              />

              <div className="cta-floating-text">
                Made With Love 💗
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default CTA;
