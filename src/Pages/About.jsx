
import React from "react";

function About() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1 className="pink-text">About RK Gift Shop</h1>
        <p>We make your special moments more beautiful.</p>
      </div>

      <div className="row align-items-center">

        <div className="col-md-6">
          <img
            src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=900"
            alt="Gift collection"
            className="img-fluid rounded-4 shadow"
          />
        </div>

        <div className="col-md-6 mt-4">
          <h2>Gifts Made With Love 💗</h2>

          <p>
            Welcome to RK Gift Shop. We provide beautiful,
            creative and unique gifts for your loved ones.
          </p>

          <h4>Our Mission</h4>
          <p>To spread happiness through thoughtful gifting.</p>

          <h4>Our Vision</h4>
          <p>To make every celebration unforgettable.</p>
        </div>

      </div>
    </section>
  );
}

export default About;
