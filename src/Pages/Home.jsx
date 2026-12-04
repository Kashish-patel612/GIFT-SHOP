
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const categories = [
  {
    name: "Birthday Gifts",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600",
    description: "Make birthdays unforgettable"
  },
  {
    name: "Anniversary Gifts",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600",
    description: "Celebrate beautiful love stories"
  },
  {
    name: "Gift Hampers",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600",
    description: "Surprise someone special"
  }
];

const products = [
  {
    name: "Luxury Gift Box",
    price: "₹999",
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600",
    tag: "BEST SELLER"
  },
  {
    name: "Beautiful Flower Bouquet",
    price: "₹799",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600",
    tag: "POPULAR"
  },
  {
    name: "Cute Teddy Gift",
    price: "₹599",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=600",
    tag: "SPECIAL"
  }
];

function Home() {
  return (
    <div className="rk-home">

      {/* Hero Section */}
      <section className="container-fluid rk-hero">
        <div className="row align-items-center">

          <div className="col-lg-6 rk-hero-content">
            <span className="rk-label">
              🎀 WELCOME TO RK GIFT SHOP
            </span>

            <h1>
              Gifts That Make
              <span> Moments Magical!</span>
            </h1>

            <p>
              Discover wonderful gifts for your loved ones.
              Celebrate every occasion with beautiful surprises,
              thoughtful presents and happiness wrapped with love.
            </p>

            <div className="rk-hero-buttons">
              <Link to="/products" className="btn rk-primary-btn">
                Shop Now →
              </Link>

              <Link to="/about" className="btn rk-outline-btn">
                Discover More
              </Link>
            </div>

            <div className="rk-trust">
              <span>🎁 Unique Gifts</span>
              <span>💗 Made With Love</span>
            </div>
          </div>

          <div className="col-lg-6 rk-hero-image">
            <img
              src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1000"
              alt="Beautiful gift boxes"
              className="img-fluid"
            />
            <div className="rk-image-note">
              <span>🎁</span>
              <div>
                <strong>Special Gifts</strong>
                <small>For Special People</small>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Benefits Section */}
      <section className="container rk-benefits">
        <div className="row g-4">

          <div className="col-md-4">
            <div className="rk-benefit-card">
              <span>🎀</span>
              <div>
                <h5>Unique Collection</h5>
                <p>Beautiful gifts for everyone</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="rk-benefit-card">
              <span>💝</span>
              <div>
                <h5>Special Packaging</h5>
                <p>Gifts wrapped with love</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="rk-benefit-card">
              <span>✨</span>
              <div>
                <h5>Memorable Moments</h5>
                <p>Celebrate every occasion</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Categories */}
      <section className="container rk-category-section">

        <div className="rk-heading">
          <span>EXPLORE OUR COLLECTION</span>
          <h2>Shop By <b>Category</b></h2>
          <p>Find something special for every celebration.</p>
        </div>

        <div className="row g-4">
          {categories.map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="rk-category-card">
                <div className="rk-category-img">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="rk-category-info">
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                  <Link to="/products">Explore Collection →</Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* Featured Products */}
      <section className="rk-featured-section">
        <div className="container">

          <div className="rk-heading">
            <span>HANDPICKED FOR YOU</span>
            <h2>Our <b>Special Gifts</b></h2>
            <p>Surprise your loved ones with our favourite collections.</p>
          </div>

          <div className="row g-4">
            {products.map((product, index) => (
              <div className="col-md-4" key={index}>
                <div className="rk-product-card">

                  <div className="rk-product-img">
                    <img src={product.image} alt={product.name} />
                    <span className="rk-product-tag">
                      {product.tag}
                    </span>
                  </div>

                  <div className="rk-product-info">
                    <h5>{product.name}</h5>
                    <h4>{product.price}</h4>
                    <Link to="/products" className="rk-product-btn">
                      View Product →
                    </Link>
                  </div>

                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link to="/products" className="btn rk-primary-btn">
              View All Products →
            </Link>
          </div>

        </div>
      </section>

      {/* Special Offer */}
      <section className="container rk-offer-section">
        <div className="row align-items-center">

          <div className="col-lg-8">
            <span>💗 MADE FOR YOUR SPECIAL MOMENTS</span>
            <h2>Give Happiness, Wrapped With Love!</h2>
            <p>
              Find the perfect surprise and make someone's day
              more beautiful.
            </p>
          </div>

          <div className="col-lg-4 text-lg-end">
            <Link to="/products" className="btn rk-offer-btn">
              Explore Gifts →
            </Link>
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="rk-final-cta">
        <div className="container text-center">
          <h2>Make Someone Smile Today! 🎁</h2>
          <p>Choose a gift that speaks from your heart.</p>
          <Link to="/contacts" className="btn rk-primary-btn">
            Contact Us →
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;
