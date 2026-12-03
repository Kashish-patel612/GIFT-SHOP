
import React from "react";

function Testimonials() {
  const reviews = [
    ["Priya", "Beautiful gifts and lovely packaging!"],
    ["Riya", "I loved the creative gift collection!"],
    ["Anjali", "Wonderful place to find special gifts!"]
  ];

  return (
    <section className="container py-5">
      <h1 className="text-center pink-text mb-5">
        Customer Testimonials
      </h1>

      <div className="row g-4">
        {reviews.map((review, index) => (
          <div className="col-md-4" key={index}>
            <div className="feature-card text-center">
              <h4 className="text-warning">★★★★★</h4>
              <p>"{review[1]}"</p>
              <h5 className="pink-text">{review[0]}</h5>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
