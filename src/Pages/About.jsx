
import React from "react";

function About() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <span className="section-tag">OUR STORY</span>
        <h1 className="section-title">About  RK Gift Shop</h1>
        <p>We believe every gift carries a beautiful emotion.</p>
      </div>

      <div className="row align-items-center g-5">
        <div className="col-md-6">
          <img
            src="https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=900"
            alt="Gift shop"
            className="img-fluid rounded-4"
          />
        </div>
        <div className="col-md-6">
          <h2>Making Every Celebration Memorable</h2>
          <p>
            Welcome to RKgift shop! We are passionate about making
            special moments more beautiful with thoughtful gifts.
          </p>
          <p>
            Our collection includes birthday gifts, anniversary
            surprises, flowers, chocolates and personalized hampers.
            We believe happiness is best when shared.
          </p>
          <div className="row mt-4">
            <div className="col-4">
              <h2 className="price">500+</h2>
              <p>Happy Customers</p>
            </div>
            <div className="col-4">
              <h2 className="price">100+</h2>
              <p>Gift Designs</p>
            </div>
            <div className="col-4">
              <h2 className="price">50+</h2>
              <p>Occasions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
