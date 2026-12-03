
import React from "react";

function Services() {
  const services = [
    ["🎁", "Gift Wrapping", "Beautiful gift packaging."],
    ["💐", "Flower Bouquets", "Lovely flower arrangements."],
    ["🎂", "Birthday Gifts", "Special birthday surprises."],
    ["💝", "Personalized Gifts", "Creative gifts for loved ones."]
  ];

  return (
    <section className="container py-5">
      <h1 className="text-center pink-text mb-5">
        Our Services
      </h1>

      <div className="row g-4">
        {services.map((item, index) => (
          <div className="col-md-3" key={index}>
            <div className="feature-card text-center">
              <h1>{item[0]}</h1>
              <h4>{item[1]}</h4>
              <p>{item[2]}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
