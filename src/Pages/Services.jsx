import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Services.css";

const servicesList = [
  {
    id: 1,
    icon: "🎁",
    badge: "MOST POPULAR",
    title: "Custom Gift Hampers",
    desc: "Build your own luxury hamper with chocolates, teddies, perfumes, and fresh flowers tailored to your budget.",
    price: "Starts at ₹499",
  },
  {
    id: 2,
    icon: "🖼️",
    badge: "PERSONALIZED",
    title: "Photo & Name Printing",
    desc: "High-definition custom printing on ceramic mugs, LED photo frames, cushions, and wooden keepsakes.",
    price: "Starts at ₹299",
  },
  {
    id: 3,
    icon: "🎀",
    badge: "SIGNATURE STYLE",
    title: "Luxury Ribbon Packaging",
    desc: "Premium pastel boxes wrapped with satin ribbons, dried flowers, wax seals, and custom message cards.",
    price: "Starts at ₹99",
  },
  {
    id: 4,
    icon: "🚀",
    badge: "EXPRESS",
    title: "Same-Day Doorstep Delivery",
    desc: "Forgot a special date? Get your gifts packed and delivered within 3–4 hours across the city.",
    price: "Starts at ₹79",
  },
  {
    id: 5,
    icon: "🌙",
    badge: "SURPRISE SPECIAL",
    title: "Midnight 12 AM Delivery",
    desc: "Make birthdays and anniversaries unforgettable with a magical midnight cake, flower, and gift surprise.",
    price: "Starts at ₹149",
  },
  {
    id: 6,
    icon: "🏢",
    badge: "BULK ORDERS",
    title: "Corporate & Event Gifting",
    desc: "Customized bulk gift boxes with company branding for Diwali, weddings, baby showers, and office events.",
    price: "Custom Quotes",
  },
  {
    id: 7,
    icon: "💌",
    badge: "FREE ADD-ON",
    title: "Handwritten Love Notes",
    desc: "Send your heartfelt message and we will hand-write it on gold-foiled calligraphy stationery.",
    price: "Complimentary",
  },
  {
    id: 8,
    icon: "💐",
    badge: "FRESH BLOOMS",
    title: "Fresh Bouquet Styling",
    desc: "Hand-tied red and pastel pink rose bouquets paired with Ferrero Rocher chocolates.",
    price: "Starts at ₹399",
  },
  {
    id: 9,
    icon: "🎥",
    badge: "DIGITAL TOUCH",
    title: "QR Video Message Card",
    desc: "Attach a scannable QR card to your gift box that plays your personal video wish when scanned.",
    price: "Starts at ₹49",
  },
];

function Services() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <div className="rk-services-page">

      {/* 1. 3D HERO BANNER */}
      <section className="rk-srv-banner">
        <div className="rk-srv-banner-content">
          <span className="rk-srv-pill">✨ PREMIUM GIFTING SERVICES</span>
          <h1>
            Turning Simple Presents Into <span>Magical Experiences!</span>
          </h1>
          <p>
            From custom hamper curation and luxury satin wrapping to midnight doorstep
            surprises — explore everything RK Gift Shop offers to make your loved ones smile.
          </p>
        </div>
      </section>

      {/* 2. 9-CARD 3D SERVICES GRID */}
      <section className="rk-srv-section">
        <div className="rk-srv-heading">
          <span>WHAT WE OFFER</span>
          <h2>Our Exclusive 3D Gifting Services</h2>
          <p>Thoughtfully designed services for every celebration and budget.</p>
        </div>

        <div className="rk-srv-grid">
          {servicesList.map((srv) => (
            <div className="rk-srv-card" key={srv.id}>
              <div className="rk-srv-top">
                <div className="rk-srv-icon-3d">{srv.icon}</div>
                <span className="rk-srv-tag">{srv.badge}</span>
              </div>

              <h3>{srv.title}</h3>
              <p>{srv.desc}</p>

              <div className="rk-srv-footer">
                <span className="rk-srv-price">{srv.price}</span>
                <button
                  className="rk-srv-btn"
                  onClick={() => setSelectedService(srv.title)}
                >
                  Book Now →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. GIFT WRAPPING & SURPRISE PACKAGES */}
      <section className="rk-srv-packages">
        <div className="rk-srv-heading">
          <span>UPGRADE YOUR SURPRISE</span>
          <h2>Signature Packaging &amp; Delivery Tiers</h2>
          <p>Choose how you want your gift presented at the doorstep.</p>
        </div>

        <div className="rk-pkg-grid">
          <div className="rk-pkg-card">
            <h4>Classic Pastel Wrap</h4>
            <div className="rk-pkg-price">FREE</div>
            <ul>
              <li>✔ Soft pastel gift wrap</li>
              <li>✔ Printed greeting tag</li>
              <li>✔ Standard daytime delivery</li>
            </ul>
            <Link to="/products" className="rk-pkg-btn">Select Gifts</Link>
          </div>

          <div className="rk-pkg-card featured">
            <div className="rk-popular-ribbon">MOST LOVED ❤️</div>
            <h4>Royal Rose-Gold Box</h4>
            <div className="rk-pkg-price">₹149</div>
            <ul>
              <li>✔ Rigid magnetic pink &amp; gold box</li>
              <li>✔ Satin ribbon bow &amp; dried petals</li>
              <li>✔ Handwritten calligraphy card</li>
              <li>✔ Priority same-day delivery</li>
            </ul>
            <Link to="/products" className="rk-pkg-btn solid">Choose Royal Box</Link>
          </div>

          <div className="rk-pkg-card">
            <h4>Grand Midnight Surprise</h4>
            <div className="rk-pkg-price">₹299</div>
            <ul>
              <li>✔ Luxury box + fairy LED lights</li>
              <li>✔ QR video message card included</li>
              <li>✔ Helium heart balloon add-on</li>
              <li>✔ Exact 12:00 AM midnight delivery</li>
            </ul>
            <Link to="/products" className="rk-pkg-btn">Book Midnight</Link>
          </div>
        </div>
      </section>

      {/* 4. QUICK SERVICE REQUEST POPUP MODAL */}
      {selectedService && (
        <div className="rk-modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="rk-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="rk-modal-close" onClick={() => setSelectedService(null)}>
              ✕
            </button>
            <span className="rk-srv-tag">INSTANT REQUEST</span>
            <h3>Book: {selectedService}</h3>
            <p>Enter your details and our gifting specialist will contact you within 15 minutes.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(`Thank you! Your request for "${selectedService}" has been received.`);
                setSelectedService(null);
              }}
            >
              <input type="text" placeholder="Your Full Name" required />
              <input type="tel" placeholder="WhatsApp / Mobile Number" required />
              <input type="date" required />
              <textarea rows="3" placeholder="Any special instructions or budget..."></textarea>
              <button type="submit" className="rk-srv-submit">
                Confirm Service Request ✨
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Services;
