
import React from "react";
import { Link } from "react-router-dom";
import CTA from "../Components/CTA";
import FAQs from "../Components/FAQs";

function Home() {

  const categories = [
    {
      name: "Birthday Gifts",
      image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600"
    },
    {
      name: "Anniversary Gifts",
      image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=600"
    },
    {
      name: "Flower Gifts",
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600"
    },
    {
      name: "Surprise Gifts",
      image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600"
    }
  ];

  const products = [
    {
      name: "Luxury Gift Box",
      price: "₹599",
      image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600"
    },
    {
      name: "Love Gift Hamper",
      price: "₹899",
      image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=600"
    },
    {
      name: "Beautiful Bouquet",
      price: "₹499",
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600"
    }
  ];

  return (
    <>
      {/* HERO SECTION */}

      <section className="gift-hero">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6 hero-content">

              <span className="hero-label">
                🎀 WELCOME TO RK GIFT SHOP
              </span>

              <h1>
                Make Every
                <span> Moment </span>
                Special!
              </h1>

              <p>
                Discover beautiful and unique gifts for your
                loved ones. Celebrate happiness, spread love
                and create unforgettable memories.
              </p>

              <div className="mt-4">
                <Link to="/products" className="btn gift-btn">
                  Shop Now →
                </Link>

                <Link to="/about" className="btn explore-btn">
                  Explore More
                </Link>
              </div>

              <div className="hero-features mt-4">
                <span>🎁 Unique Gifts</span>
                <span>💝 Beautiful Packaging</span>
                <span>💗 Made With Love</span>
              </div>

            </div>

            <div className="col-lg-6 text-center">
              <img
                src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1000"
                alt="Beautiful gift collection"
                className="hero-image"
              />
            </div>

          </div>
        </div>
      </section>


      {/* CATEGORY SECTION */}

      <section className="container py-5">

        <div className="text-center section-heading">
          <span>OUR COLLECTION</span>
          <h2>Shop By Category</h2>
          <p>Find the perfect gift for every special occasion.</p>
        </div>

        <div className="row g-4">

          {categories.map((item, index) => (
            <div className="col-sm-6 col-lg-3" key={index}>

              <Link to="/products" className="category-link">

                <div className="category-card">

                  <img src={item.image} alt={item.name} />

                  <div className="category-overlay">
                    <h4>{item.name}</h4>
                    <span>Explore Collection →</span>
                  </div>

                </div>

              </Link>

            </div>
          ))}

        </div>
      </section>


      {/* ABOUT SECTION */}

      <section className="about-home py-5">
        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1512909006721-3d6018887383?w=900"
                alt="Special gift box"
                className="about-home-image"
              />
            </div>

            <div className="col-lg-6">

              <span className="pink-heading">
                ABOUT RK GIFT SHOP
              </span>

              <h2>
                Gifts That Speak
                <span> From The Heart 💗</span>
              </h2>

              <p>
                At RK Gift Shop, we believe every gift tells
                a beautiful story. We bring you creative,
                stylish and memorable gifts for every occasion.
              </p>

              <p>
                From birthdays to anniversaries, make your
                special moments unforgettable with us.
              </p>

              <Link to="/about" className="btn gift-btn">
                Read More →
              </Link>

            </div>

          </div>

        </div>
      </section>


      {/* FEATURED PRODUCTS */}

      <section className="container py-5">

        <div className="text-center section-heading">
          <span>OUR BEST COLLECTION</span>
          <h2>Featured Gifts</h2>
          <p>Beautiful surprises for your special people.</p>
        </div>

        <div className="row g-4">

          {products.map((item, index) => (
            <div className="col-md-4" key={index}>

              <div className="featured-card">

                <div className="featured-image">
                  <img src={item.image} alt={item.name} />
                  <span className="new-badge">Popular</span>
                </div>

                <div className="featured-details text-center">
                  <h5>{item.name}</h5>
                  <h4>{item.price}</h4>

                  <Link to="/products" className="btn gift-btn">
                    View Product
                  </Link>
                </div>

              </div>

            </div>
          ))}

        </div>

        <div className="text-center mt-5">
          <Link to="/products" className="btn gift-btn">
            View All Products →
          </Link>
        </div>

      </section>


      {/* SPECIAL OFFER */}

      <section className="special-offer">
        <div className="container text-center">

          <span>🎀 SPECIAL GIFT COLLECTION 🎀</span>

          <h2>
            Make Your Loved Ones Smile!
          </h2>

          <p>
            Beautiful gifts, lovely surprises and
            unforgettable memories.
          </p>

          <Link to="/products" className="btn offer-btn">
            Shop Your Favourite Gifts
          </Link>

        </div>
      </section>


      {/* WHY CHOOSE US */}

      <section className="container py-5">

        <div className="text-center section-heading">
          <span>WHY CHOOSE US</span>
          <h2>Why People Love RK Gift Shop</h2>
        </div>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="why-card">
              <h1>🎁</h1>
              <h4>Unique Collection</h4>
              <p>Beautiful and creative gifts for every occasion.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="why-card">
              <h1>💝</h1>
              <h4>Lovely Packaging</h4>
              <p>Special packaging to make every gift memorable.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="why-card">
              <h1>🚚</h1>
              <h4>Special Service</h4>
              <p>Friendly assistance to help you choose a gift.</p>
            </div>
          </div>

        </div>
      </section>


      {/* TESTIMONIALS */}

      <section className="testimonial-home py-5">

        <div className="container">

          <div className="text-center section-heading">
            <span>HAPPY CUSTOMERS</span>
            <h2>What Our Customers Say</h2>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="review-card">
                <h4>★★★★★</h4>
                <p>
                  "Beautiful gifts and amazing packaging.
                  I really loved the collection!"
                </p>
                <h5>Priya</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="review-card">
                <h4>★★★★★</h4>
                <p>
                  "The gifts were lovely and perfect
                  for my special occasion."
                </p>
                <h5>Riya</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="review-card">
                <h4>★★★★★</h4>
                <p>
                  "Wonderful gift collection.
                  I will definitely visit again!"
                </p>
                <h5>Anjali</h5>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* CTA AND FAQ */}

      <CTA />
      <FAQs />

    </>
  );
}

export default Home;
