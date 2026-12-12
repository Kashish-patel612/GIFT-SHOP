
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="rk-home">

      {/* HERO SECTION */}
      <section className="rk-hero">
        <div className="rk-hero-content">
          <span className="rk-subtitle">WELCOME TO RK GIFT SHOP</span>

          <h1>
            Make Every Moment<span> Special!</span>
          </h1>

          <p>
            Discover beautiful gifts for your loved ones.
            Make every celebration memorable with our exclusive gift collection.
          </p>

          <Link to="/products" className="rk-main-btn">
            Explore Collection →
          </Link>
        </div>

        <div className="rk-hero-image-box">
          <img
            src="/rk-gift-shop.png"
            alt="RK Gift Shop"
            className="rk-hero-image"
          />
        </div>
      </section>

      {/* OUR BEAUTIFUL GIFT COLLECTION */}
      <section className="rk-section rk-gift-section">
        <div className="rk-section-heading">
          <span>EXPLORE OUR SPECIAL COLLECTION</span>
          <h2>Our Beautiful Gift Collection</h2>
          <p>Beautiful gifts for every special occasion.</p>
        </div>

        <div className="rk-gift-grid">

          <Link to="/products" className="rk-gift-card">
            <h3>Birthday Gifts 🎂</h3>
            <img
              src="/birthday.png"
              alt="Birthday Gifts"
            />
          </Link>

          <Link to="/products" className="rk-gift-card">
            <h3>Love Gifts ❤️</h3>
            <img
              src="/love.png"
              alt="Love Gifts"
            />
          </Link>

          <Link to="/products" className="rk-gift-card">
            <h3>Gift Hampers 🎁</h3>
            <img
              src="/hamper.png"
              alt="Gift Hampers"
            />
          </Link>

        </div>
      </section>

      {/* SPECIAL OFFER */}
      <section className="rk-offer">
        <span>MAKE SOMEONE SMILE</span>
        <h2>Gifts That Speak From The Heart!</h2>
        <p>
          Explore our beautiful gift collection and surprise your loved ones.
        </p>
        <Link to="/products" className="rk-offer-btn">
          Shop Now →
        </Link>
      </section>

      {/* WHY CHOOSE US */}
      <section className="rk-section">
        <div className="rk-section-heading">
          <span>WHY RK GIFT SHOP?</span>
          <h2>Why Choose Us?</h2>
          <p>Making your gifting experience special.</p>
        </div>

        <div className="rk-feature-grid">

          <div className="rk-feature-card">
            <div>🎁</div>
            <h3>Unique Gifts</h3>
            <p>Beautiful and special gifts for every occasion.</p>
          </div>

          <div className="rk-feature-card">
            <div>💝</div>
            <h3>Lovely Packaging</h3>
            <p>Attractive gift packaging to make surprises memorable.</p>
          </div>

          <div className="rk-feature-card">
            <div>✨</div>
            <h3>Quality Products</h3>
            <p>Thoughtfully selected gifts for your loved ones.</p>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="rk-final-cta">
        <h2>Ready To Make Someone Smile?</h2>
        <p>
          Choose a beautiful gift and make their day special!
        </p>
        <Link to="/products" className="rk-main-btn">
          Explore Products →
        </Link>
      </section>

    </div>
  );
}

export default Home;
