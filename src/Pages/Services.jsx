
import React from "react";

function Service() {
  const services = [
    ["🎁", "Gift Wrapping", "Beautiful and premium gift wrapping for every occasion."],
    ["💝", "Personalized Gifts", "Customize gifts with names, photos and special messages."],
    ["🚚", "Gift Delivery", "Send surprises to your loved ones with convenient delivery."],
    ["🌹", "Special Hampers", "Unique gift hampers designed with love and creativity."]
  ];

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <span className="section-tag">WHAT WE OFFER</span>
        <h1 className="section-title">Our Services</h1>
        <p>Making your special moments even more special.</p>
      </div>

      <div className="row g-4">
        {services.map((s, i) => (
          <div className="col-md-6 col-lg-3" key={i}>
            <div className="service-card text-center">
              <div className="occasion-icon">{s[0]}</div>
              <h4>{s[1]}</h4>
              <p>{s[2]}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Service;
