
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const [rotation, setRotation] = useState({
    x: 0,
    y: 0
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setRotation({
      x: (0.5 - y) * 18,
      y: (x - 0.5) * 18
    });
  };

  const resetRotation = () => {
    setRotation({ x: 0, y: 0 });
  };

  const collections = [
    {
      title: "Birthday Gifts",
      icon: "🎂",
      image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700",
      description: "Make birthdays unforgettable."
    },
    {
      title: "Love Gifts",
      icon: "❤️",
      image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=700",
      description: "Express your love beautifully."
    },
    {
      title: "Gift Hampers",
      icon: "🎁",
      image: "https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=700",
      description: "Surprise someone special."
    }
  ];

  return (
    <div className="rk-home">

      {/* HERO SECTION */}
      <section className="rk-hero">
        <div className="container">
          <div className="row align-items-center">

            {/* LEFT CONTENT */}
            <div className="col-lg-6 hero-content">

              <span className="welcome-label">
                🎀 WELCOME TO RK GIFT SHOP
              </span>

              <h1>
                Gifts That Make
                <span> Moments Magical!</span>
              </h1>

              <p>
                Discover beautiful gifts for birthdays,
                anniversaries, weddings and every celebration.
                Share happiness with gifts made with love.
              </p>

              <div className="hero-buttons">
                <Link to="/products" className="btn rk-btn">
                  Explore Gifts <i className="bi bi-arrow-right"></i>
                </Link>

                <Link to="/contact" className="btn rk-btn-outline">
                  Contact Us
                </Link>
              </div>

              <div className="hero-rating">
                ⭐⭐⭐⭐⭐
                <span> Make every moment special!</span>
              </div>

              <div className="hero-stats">
                <div>
                  <h3>100+</h3>
                  <p>Gift Ideas</p>
                </div>
                <div>
                  <h3>50+</h3>
                  <p>Happy Moments</p>
                </div>
                <div>
                  <h3>24/7</h3>
                  <p>Love & Care</p>
                </div>
              </div>

            </div>

            {/* RIGHT 3D IMAGE */}
            <div className="col-lg-6 mt-5 mt-lg-0">

              <div
                className="gift-scene"
                onMouseMove={handleMouseMove}
                onMouseLeave={resetRotation}
              >

                <div
                  className="gift-3d-card"
                  style={{
                    transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
                  }}
                >

                  <img
                    src="/rk-gift-shop.png"
                    alt="Beautiful RK Gift Shop collection"
                    className="rk-hero-image"
                  />

                  <div className="gift-shine"></div>

                </div>

                {/* FLOATING CARD */}
                <div className="gift-info-card">
                  <span className="gift-box-icon">🎁</span>
                  <div>
                    <h6>Made With Love</h6>
                    <p>Special moments matter</p>
                  </div>
                </div>

                <span className="gift-decoration decoration-one">✦</span>
                <span className="gift-decoration decoration-two">✧</span>
                <span className="gift-heart">♡</span>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container rk-features">
        <div className="row g-4">

          {[
            ["bi-gift", "Special Gifts", "Gifts for every occasion"],
            ["bi-heart", "Made With Love", "Beautiful memories"],
            ["bi-truck", "Easy Delivery", "Convenient delivery options"],
            ["bi-stars", "Unique Designs", "Creative gifting ideas"]
          ].map((item, index) => (
            <div className="col-6 col-lg-3" key={index}>
              <div className="feature-box">
                <i className={`bi ${item[0]}`}></i>
                <h5>{item[1]}</h5>
                <p>{item[2]}</p>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="rk-collection-section py-5">
        <div className="container">

          <div className="text-center section-title mb-5">
            <span>OUR COLLECTION</span>
            <h2>Find Your Perfect Gift</h2>
            <p>Beautiful surprises for your favourite people.</p>
          </div>

          <div className="row g-4">

            {collections.map((item, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="collection-card">

                  <div className="collection-image">
                    <img src={item.image} alt={item.title} />
                    <span>{item.icon}</span>
                  </div>

                  <div className="collection-content text-center">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>

                    <Link to="/products">
                      Explore Now →
                    </Link>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* OFFER SECTION */}
      <section className="container py-5">
        <div className="rk-offer text-center">

          <div className="offer-decoration">🎁 💝 🎀</div>

          <span>GIFT SOMETHING SPECIAL</span>

          <h2>Happiness Comes In A Beautiful Box!</h2>

          <p>
            Choose a lovely surprise and make someone's day memorable.
          </p>

          <Link to="/products" className="btn offer-btn">
            Shop Gifts Now →
          </Link>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="rk-why-section py-5">
        <div className="container text-center">

          <span>WHY RK GIFT SHOP?</span>
          <h2>We Make Gifting More Beautiful</h2>

          <div className="row g-4 mt-4">

            {[
              ["💖", "Spread Happiness", "Make your loved ones feel special."],
              ["🎀", "Creative Designs", "Beautiful ideas for every occasion."],
              ["✨", "Special Memories", "Turn moments into memories."]
            ].map((item, index) => (
              <div className="col-md-4" key={index}>
                <div className="why-card">
                  <div>{item[0]}</div>
                  <h5>{item[1]}</h5>
                  <p>{item[2]}</p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="container py-5">
        <div className="rk-final-cta text-center">

          <h2>Ready To Surprise Someone? 💗</h2>
          <p>Explore our beautiful collection and spread happiness.</p>

          <Link to="/products" className="btn btn-warning rounded-pill px-5">
            Start Shopping →
          </Link>

        </div>
      </section>

    </div>
  );
}

export default Home;
