
import React from "react";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="cta-section text-center py-5">
      <div className="container">
        <h2>Make Someone Feel Special! 💝</h2>
        <p>Choose the perfect gift for your loved ones.</p>

        <Link to="/products" className="btn btn-pink btn-lg">
          Explore Gifts
        </Link>
      </div>
    </section>
  );
}

export default CTA;
