import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const giftCategories = [
  { id: 1, title: "Birthday Gifts 🎂", image: "/birthday.png" },
  { id: 2, title: "Love Gifts ❤️", image: "/love.png" },
  { id: 3, title: "Gift Hampers 🎁", image: "/hamper.png" },
  { id: 4, title: "Anniversary Gifts 💍", image: "/anniversary.png" },
  { id: 5, title: "Chocolate Boxes 🍫", image: "/chocolate.png" },
  { id: 6, title: "Personalized Gifts 🖼️", image: "/personalized.png" },
  { id: 7, title: "Teddy & Soft Toys 🧸", image: "/teddy.png" },
  { id: 8, title: "Flower Bouquets 💐", image: "/flowers.png" },
  { id: 9, title: "Festival Specials ✨", image: "/festival.png" },
];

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

      {/* OUR BEAUTIFUL GIFT COLLECTION (9 Cards) */}
      <section className="rk-section rk-gift-section">
        <div className="rk-section-heading">
          <span>EXPLORE OUR SPECIAL COLLECTION</span>
          <h2>Our Beautiful Gift Collection</h2>
          <p>Beautiful gifts for every special occasion.</p>
        </div>

        <div className="rk-gift-grid">
          {giftCategories.map((item) => (
            <Link to="/products" key={item.id} className="rk-gift-card">
              <h3>{item.title}</h3>
              <img src={item.image} alt={item.title} />
            </Link>
          ))}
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

          <div className="rk-feature-card">
            <div>🚚</div>
            <h3>Fast Delivery</h3>
            <p>Quick and safe doorstep delivery right on time.</p>
          </div>

          <div className="rk-feature-card">
            <div>💌</div>
            <h3>Personal Touch</h3>
            <p>Add custom love notes and personalized gift cards.</p>
          </div>

          <div className="rk-feature-card">
            <div>💰</div>
            <h3>Affordable Prices</h3>
            <p>Best value gifts that fit every budget effortlessly.</p>
          </div>

          <div className="rk-feature-card">
            <div>🎧</div>
            <h3>24/7 Support</h3>
            <p>Friendly customer support ready to help anytime.</p>
          </div>

          <div className="rk-feature-card">
            <div>🔒</div>
            <h3>Safe &amp; Secure</h3>
            <p>100% secure checkout and reliable order handling.</p>
          </div>

          <div className="rk-feature-card">
            <div>😊</div>
            <h3>Happy Customers</h3>
            <p>Trusted by hundreds of smiling gift senders.</p>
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
