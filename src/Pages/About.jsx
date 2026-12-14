import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  const [activeTab, setActiveTab] = useState("story");

  const tabContent = {
    story: {
      badge: "EST. 2024 • VADODARA",
      title: "Born From A Simple Idea: Making Gifting Effortless",
      text: "RK Gift Shop started with a passion for turning simple presents into unforgettable memories. Whether it is a midnight birthday surprise or a heartfelt anniversary keepsake, we curate every hamper and gift box with personal care.",
      points: [
        "Hand-curated gifts for every relationship & budget",
        "Custom message cards included free with every order",
        "Locally crafted & quality-checked before dispatch",
      ],
      image: "/story.png",
      caption: "✨ Spreading Joy Since 2024",
    },
    process: {
      badge: "BEHIND THE SCENES",
      title: "How We Craft Your Perfect Surprise",
      text: "Every order goes through a 4-stage quality and aesthetic check so that when your loved one opens the box, it feels magical from the very first glance.",
      points: [
        "Step 1: Fresh selection of chocolates, flowers & keepsakes",
        "Step 2: Signature satin-ribbon & pastel box wrapping",
        "Step 3: Protective cushioning for damage-free transit",
      ],
      image: "/packing.png",
      caption: "🎀 Hand-Packed With Satin Ribbons & Care",
    },
    promise: {
      badge: "100% HAPPINESS GUARANTEE",
      title: "Why Thousands Trust RK Gift Shop",
      text: "We treat every gift as if we are sending it to our own family. Punctuality, hygiene, and premium presentation are at the core of everything we deliver.",
      points: [
        "On-time delivery promise for special dates",
        "Transparent pricing with zero hidden charges",
        "Dedicated WhatsApp & call support for custom hampers",
      ],
      image: "/promise.png",
      caption: "4.9 ★ Rated by 5,000+ Gift Senders",
    },
  };

  return (
    <div className="rk-about-page">

      {/* 1. EDITORIAL SPLIT HEADER */}
      <section className="rk-about-banner">
        <div className="rk-about-banner-inner">
          <span className="rk-about-pill">✨ KNOW WHO WE ARE</span>
          <h1>More Than Just A Gift Shop — We Deliver Emotions</h1>
          <p>
            From handcrafted chocolate hampers to personalized photo frames, RK Gift Shop
            helps you celebrate life's sweetest milestones in style.
          </p>
        </div>
      </section>

      {/* 2. INTERACTIVE STORY TABS + DYNAMIC 3D IMAGE */}
      <section className="rk-about-interactive">
        <div className="rk-tabs-container">
          <div className="rk-tab-buttons">
            <button
              className={activeTab === "story" ? "rk-tab-btn active" : "rk-tab-btn"}
              onClick={() => setActiveTab("story")}
            >
              📖 Our Story
            </button>
            <button
              className={activeTab === "process" ? "rk-tab-btn active" : "rk-tab-btn"}
              onClick={() => setActiveTab("process")}
            >
              🎀 How We Pack
            </button>
            <button
              className={activeTab === "promise" ? "rk-tab-btn active" : "rk-tab-btn"}
              onClick={() => setActiveTab("promise")}
            >
              🛡️ Our Promise
            </button>
          </div>

          <div className="rk-tab-panel">
            <div className="rk-tab-text">
              <span className="rk-panel-badge">{tabContent[activeTab].badge}</span>
              <h2>{tabContent[activeTab].title}</h2>
              <p>{tabContent[activeTab].text}</p>
              <ul className="rk-panel-list">
                {tabContent[activeTab].points.map((point, index) => (
                  <li key={index}>✔ {point}</li>
                ))}
              </ul>
            </div>

            <div className="rk-tab-image-card">
              <img
                src={tabContent[activeTab].image}
                alt={tabContent[activeTab].title}
              />
              <div className="rk-glass-badge">
                <strong>{tabContent[activeTab].caption}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS TIMELINE (6 Steps) */}
      <section className="rk-journey-section">
        <div className="rk-journey-head">
          <span>SEAMLESS EXPERIENCE</span>
          <h2>How Your Gift Reaches Your Loved Ones</h2>
        </div>

        <div className="rk-journey-grid">
          <div className="rk-step-card">
            <div className="rk-step-num">01</div>
            <h3>Choose A Gift</h3>
            <p>Browse our 9+ curated collections for birthdays, anniversaries, or festivals.</p>
          </div>

          <div className="rk-step-card">
            <div className="rk-step-num">02</div>
            <h3>Add Personal Note</h3>
            <p>Include a custom message, name, or photo to make the surprise truly one-of-a-kind.</p>
          </div>

          <div className="rk-step-card">
            <div className="rk-step-num">03</div>
            <h3>Quality Inspection</h3>
            <p>Every item is freshly checked for perfection, hygiene, and zero defects.</p>
          </div>

          <div className="rk-step-card">
            <div className="rk-step-num">04</div>
            <h3>Luxury Wrapping</h3>
            <p>Our team hand-packs your gift in signature pastel boxes with satin bows.</p>
          </div>

          <div className="rk-step-card">
            <div className="rk-step-num">05</div>
            <h3>Live Order Updates</h3>
            <p>Get instant WhatsApp &amp; SMS tracking updates until your gift is delivered.</p>
          </div>

          <div className="rk-step-card">
            <div className="rk-step-num">06</div>
            <h3>Express Delivery</h3>
            <p>Delivered safely at their doorstep right on time to create pure joy.</p>
          </div>
        </div>
      </section>

      {/* 4. CUSTOMER LOVE / TESTIMONIALS (6 Reviews) */}
      <section className="rk-reviews-section">
        <div className="rk-journey-head">
          <span>REAL STORIES</span>
          <h2>What Our Customers Say</h2>
        </div>

        <div className="rk-reviews-grid">
          <div className="rk-review-card">
            <div className="rk-stars">⭐⭐⭐⭐⭐</div>
            <p>
              "Ordered a chocolate &amp; rose hamper for my sister's birthday. The 3D-style
              packaging and handwritten note made her day!"
            </p>
            <h4>— Priya Patel, Vadodara</h4>
          </div>

          <div className="rk-review-card">
            <div className="rk-stars">⭐⭐⭐⭐⭐</div>
            <p>
              "Best place for last-minute anniversary gifts. The personalized frame quality
              was super premium and delivered right on time."
            </p>
            <h4>— Rahul Sharma, Ahmedabad</h4>
          </div>

          <div className="rk-review-card">
            <div className="rk-stars">⭐⭐⭐⭐⭐</div>
            <p>
              "Their collection is so unique and affordable. Everything arrived neatly packed
              with zero damage. Highly recommended!"
            </p>
            <h4>— Sneha Joshi, Surat</h4>
          </div>

          <div className="rk-review-card">
            <div className="rk-stars">⭐⭐⭐⭐⭐</div>
            <p>
              "Ordered a cute teddy &amp; flower bouquet combo for Valentine's Day. The pastel
              pink box looked straight out of a movie!"
            </p>
            <h4>— Ananya Desai, Vadodara</h4>
          </div>

          <div className="rk-review-card">
            <div className="rk-stars">⭐⭐⭐⭐⭐</div>
            <p>
              "Needed 10 custom Diwali gift hampers for my office team. RK Gift Shop customized
              every box beautifully within my budget."
            </p>
            <h4>— Vikram Mehta, Rajkot</h4>
          </div>

          <div className="rk-review-card">
            <div className="rk-stars">⭐⭐⭐⭐⭐</div>
            <p>
              "Super helpful support on WhatsApp! They helped me pick the exact personalized
              mug and chocolates for my best friend."
            </p>
            <h4>— Kavita Shah, Bharuch</h4>
          </div>
        </div>
      </section>

      {/* 5. USEFUL OCCASION HELPER BANNER */}
      <section className="rk-about-footer-cta">
        <div className="rk-cta-box">
          <h2>Not Sure What To Gift?</h2>
          <p>
            Explore our best-selling hampers or contact us directly for a custom gift
            recommendation tailored to your budget.
          </p>
          <div className="rk-cta-btns">
            <Link to="/products" className="rk-btn-solid">
              Browse All Gifts →
            </Link>
            <Link to="/contact" className="rk-btn-outline">
              Ask For Custom Hamper
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;
