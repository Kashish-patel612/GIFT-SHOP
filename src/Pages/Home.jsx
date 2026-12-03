
import React from "react";
import { Link } from "react-router-dom";
import CTA from "../Components/CTA";
import FAQs from "../Components/FAQs";

function Home() {
  return (
    <>
      <section className="home-banner">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6">
              <h5 className="pink-text">
                WELCOME TO RK GIFT SHOP
              </h5>

              <h1 className="display-3 fw-bold">
                Make Every Moment
                <span className="pink-text"> Special!</span>
              </h1>

              <p className="lead mt-3">
                Discover beautiful gifts for birthdays,
                anniversaries and celebrations.
              </p>

              <Link to="/products" className="btn btn-pink btn-lg mt-3">
                Shop Now
              </Link>

              <Link to="/about" className="btn btn-outline-dark btn-lg mt-3 ms-2">
                Learn More
              </Link>
            </div>

            <div className="col-lg-6 mt-4">
              <img
                src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1000"
                alt="Beautiful gift boxes"
                className="home-image"
              />
            </div>

          </div>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="text-center mb-5">
          Why Choose RK Gift Shop?
        </h2>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="feature-card text-center">
              <h1>🎁</h1>
              <h4>Unique Gifts</h4>
              <p>Beautiful gifts for every occasion.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card text-center">
              <h1>💝</h1>
              <h4>Beautiful Packaging</h4>
              <p>Attractive gift wrapping for everyone.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card text-center">
              <h1>💗</h1>
              <h4>Made With Love</h4>
              <p>Make every celebration memorable.</p>
            </div>
          </div>

        </div>
      </section>

      <CTA />
      <FAQs />
    </>
  );
}

export default Home;
