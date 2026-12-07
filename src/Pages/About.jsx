
import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./About.css";

function About() {

  const navigate = useNavigate();

  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="container text-center">
          <h1>About Our Gift Shop ♡</h1>
          <p>
            Making Every Moment Special With Beautiful Gifts!
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="container py-5">
        <div className="row align-items-center g-4">

          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800"
              alt="Gift Shop"
              className="about-main-img"
            />
          </div>

          <div className="col-md-6">
            <h2>Welcome To Our Gift Shop</h2>

            <p>
              Welcome to our beautiful gift shop! We believe
              that every gift tells a story and every moment
              deserves to be celebrated.
            </p>

            <p>
              Our gift shop offers a wonderful collection
              of birthday gifts, chocolate hampers, teddy bears,
              flowers and special gifts for your loved ones.
            </p>

            <p>
              Our goal is to make your celebrations more
              beautiful with unique and lovely gifts.
            </p>

            <button
              className="about-btn"
              onClick={() => navigate("/products")}
            >
              Explore Products ♡
            </button>
          </div>

        </div>
      </section>

      {/* Our Story */}
      <section className="story-section py-5">
        <div className="container text-center">
          <h2>Our Story ♡</h2>

          <p>
            Our journey started with a simple idea:
            spreading happiness through gifts.
            We want everyone to find the perfect gift
            for their special people and special occasions.
          </p>
        </div>
      </section>

      {/* Mission Vision */}
      <section className="container py-5">
        <div className="row g-4">

          <div className="col-md-6">
            <div className="about-info-card">
              <h2>🎯 Our Mission</h2>
              <p>
                Our mission is to provide beautiful,
                creative and affordable gifts that bring
                smiles to people's faces.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="about-info-card">
              <h2>🌟 Our Vision</h2>
              <p>
                Our vision is to become a trusted gift
                shopping destination where every customer
                finds something special.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="choose-section py-5">
        <div className="container text-center">

          <h2>Why Choose Us? ♡</h2>

          <div className="row g-4 mt-3">

            <div className="col-md-3 col-sm-6">
              <div className="choose-card">
                <h1>🎁</h1>
                <h5>Unique Gifts</h5>
                <p>Beautiful and creative gift collections.</p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6">
              <div className="choose-card">
                <h1>💝</h1>
                <h5>Best Quality</h5>
                <p>Special gifts with lovely packaging.</p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6">
              <div className="choose-card">
                <h1>🚚</h1>
                <h5>Fast Delivery</h5>
                <p>Convenient gift delivery service.</p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6">
              <div className="choose-card">
                <h1>❤️</h1>
                <h5>Customer Love</h5>
                <p>Customer satisfaction is our priority.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="about-bottom text-center py-5">
        <div className="container">
          <h2>Make Someone Feel Special! ♡</h2>

          <p>
            Find the perfect gift for your loved ones today.
          </p>

          <button
            className="about-btn"
            onClick={() => navigate("/contact")}
          >
            Contact Us ♡
          </button>
        </div>
      </section>

    </div>
  );
}

export default About;
