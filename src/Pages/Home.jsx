
import React from "react";
import { Link } from "react-router-dom";
import CTA from "../Components/CTA";
import "./Home.css";

const categories = [
  {
    name: "Birthday Magic",
    subtitle: "Make their day unforgettable",
    image: "photo-1513201099705-a9746e1e201f",
    tag: "CELEBRATE"
  },
  {
    name: "Love & Romance",
    subtitle: "Surprises straight from the heart",
    image: "photo-1518895949257-7621c3c786d7",
    tag: "LOVE"
  },
  {
    name: "Cute Surprises",
    subtitle: "Little gifts, endless happiness",
    image: "photo-1559454403-b8fb88521f11",
    tag: "ADORABLE"
  },
  {
    name: "Luxury Hampers",
    subtitle: "For moments that deserve more",
    image: "photo-1549465220-1a8b9238cd48",
    tag: "PREMIUM"
  }
];

const products = [
  {
    name: "Blush Blossom Box",
    price: "₹899",
    oldPrice: "₹1,199",
    image: "photo-1549465220-1a8b9238cd48",
    label: "BESTSELLER"
  },
  {
    name: "Forever Love Hamper",
    price: "₹1,499",
    oldPrice: "₹1,899",
    image: "photo-1518895949257-7621c3c786d7",
    label: "POPULAR"
  },
  {
    name: "Sweet Teddy Surprise",
    price: "₹699",
    oldPrice: "₹899",
    image: "photo-1559454403-b8fb88521f11",
    label: "CUTE PICK"
  }
];

function Home() {
  return (
    <div className="rk-home">

      {/* Announcement Bar */}
      <div className="rk-announcement">
        ✨ A LITTLE GIFT, A LOT OF HAPPINESS
        <span> | DISCOVER THE MAGIC AT RK GIFT SHOP | </span>
        🎁 MADE WITH LOVE
      </div>

      {/* Hero Section */}
      <section className="rk-hero">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <div className="hero-content">

                <span className="hero-label">
                  ✦ THE ROYAL GIFT EXPERIENCE ✦
                </span>

                <h1>
                  Not Just Gifts.
                  <span> Little Pieces of Love.</span>
                </h1>

                <p>
                  Discover beautiful surprises, thoughtful
                  treasures and magical gifts that make every
                  moment unforgettable.
                </p>

                <div className="hero-buttons">
                  <Link to="/products" className="hero-primary-btn">
                    Explore Collection <span>→</span>
                  </Link>

                  <Link to="/about" className="hero-secondary-btn">
                    Our Story ♡
                  </Link>
                </div>

                <div className="hero-trust">
                  <span>✦ Beautifully Curated</span>
                  <span>✦ Wrapped With Love</span>
                </div>

              </div>
            </div>

            <div className="col-lg-6">
              <div className="hero-visual">

                <div className="hero-glow"></div>

                <img
                  src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1000"
                  alt="Beautiful luxury gift collection"
                  className="hero-main-image"
                />

                <div className="floating-gift-card">
                  <span>🎁</span>
                  <div>
                    <strong>Made With Love</strong>
                    <small>Special moments matter</small>
                  </div>
                </div>

                <div className="floating-star star-one">✦</div>
                <div className="floating-star star-two">✧</div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Brand Promise */}
      <section className="rk-promises">
        <div className="container">
          <div className="row text-center g-3">

            <div className="col-6 col-md-3">
              <div className="promise-item">
                <span>🎀</span>
                <h6>Pretty Packaging</h6>
                <small>Every detail matters</small>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="promise-item">
                <span>💝</span>
                <h6>Thoughtful Gifts</h6>
                <small>Chosen with love</small>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="promise-item">
                <span>✨</span>
                <h6>Unique Collection</h6>
                <small>Something special</small>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="promise-item">
                <span>🎁</span>
                <h6>Happy Moments</h6>
                <small>Memories that last</small>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="rk-category-section">
        <div className="container">

          <div className="section-heading">
            <span>CURATED FOR EVERY OCCASION</span>
            <h2>The Gift Edit</h2>
            <p>Find the perfect expression of your feelings.</p>
          </div>

          <div className="row g-4">
            {categories.map((item, index) => (
              <div className="col-6 col-lg-3" key={item.name}>
                <Link to="/products" className="category-card">

                  <div className="category-image-wrap">
                    <img
                      src={`https://images.unsplash.com/${item.image}?w=700`}
                      alt={item.name}
                    />
                    <span className="category-tag">
                      {item.tag}
                    </span>
                    <div className="category-overlay">
                      Discover Collection →
                    </div>
                  </div>

                  <div className="category-info">
                    <h4>{item.name}</h4>
                    <p>{item.subtitle}</p>
                  </div>

                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Trending Products */}
      <section className="rk-products-section">
        <div className="container">

          <div className="section-heading">
            <span>LOVED BY EVERYONE</span>
            <h2>Trending Treasures</h2>
            <p>Our most-loved surprises, selected for you.</p>
          </div>

          <div className="row g-4">
            {products.map((product) => (
              <div className="col-md-4" key={product.name}>
                <div className="rk-product-card">

                  <div className="product-image-wrap">
                    <img
                      src={`https://images.unsplash.com/${product.image}?w=700`}
                      alt={product.name}
                    />
                    <span className="product-label">
                      {product.label}
                    </span>
                    <span className="product-heart">♡</span>
                  </div>

                  <div className="product-details">
                    <h4>{product.name}</h4>

                    <div className="product-price">
                      <strong>{product.price}</strong>
                      <del>{product.oldPrice}</del>
                    </div>

                    <Link to="/products" className="product-shop-btn">
                      View Gift →
                    </Link>
                  </div>

                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link to="/products" className="all-products-btn">
              Explore All Gifts →
            </Link>
          </div>

        </div>
      </section>

      {/* Special Story Section */}
      <section className="rk-story-section">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <div className="story-image">
                <img
                  src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=900"
                  alt="Elegant gift hamper"
                />
                <div className="story-sticker">
                  <span>♡</span>
                  GIFTED WITH LOVE
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="story-content">
                <span>MORE THAN JUST A PRESENT</span>
                <h2>
                  Every Gift Has
                  <em> A Beautiful Story.</em>
                </h2>

                <p>
                  We believe the best gifts are not just things.
                  They are feelings, memories and little moments
                  of happiness wrapped beautifully for someone special.
                </p>

                <Link to="/about" className="story-btn">
                  Discover Our Story →
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Occasion Banner */}
      <section className="rk-occasion-section">
        <div className="container">
          <div className="occasion-box">

            <div>
              <span>YOUR SPECIAL DAY DESERVES SOMETHING SPECIAL</span>
              <h2>Make Someone's Day Magical!</h2>
              <p>Choose a gift that makes their heart smile.</p>
              <Link to="/products" className="occasion-btn">
                Find Your Perfect Gift →
              </Link>
            </div>

            <div className="occasion-decoration">🎁</div>

          </div>
        </div>
      </section>

      {/* Reusable CTA */}
      <div className="container">
        <CTA />
      </div>

    </div>
  );
}

export default Home;
