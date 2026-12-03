
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./FAQs.css";

const faqData = [
  {
    category: "Orders",
    question: "How can I place an order?",
    answer:
      "Explore our gift collection, choose your favourite product and contact our team through the Contact Us page to place your order."
  },
  {
    category: "Orders",
    question: "Can I cancel or change my order?",
    answer:
      "Please contact us as soon as possible. Order changes or cancellations depend on the preparation and dispatch status."
  },
  {
    category: "Delivery",
    question: "Do you provide home delivery?",
    answer:
      "Delivery options depend on your location. Contact our team with your delivery address to check availability."
  },
  {
    category: "Delivery",
    question: "How long does delivery take?",
    answer:
      "Delivery time depends on the product and delivery location. Our team will share the estimated delivery time when you order."
  },
  {
    category: "Products",
    question: "Can I customize my gifts?",
    answer:
      "Yes! You can ask us about personalized gifts, special messages and gift arrangements. Customization depends on product availability."
  },
  {
    category: "Products",
    question: "Are the products exactly like the pictures?",
    answer:
      "We try to show accurate product pictures. Slight differences in colour, decoration or packaging may occur."
  },
  {
    category: "Payment",
    question: "What payment methods are available?",
    answer:
      "Please contact our team to confirm the currently available payment methods before placing your order."
  },
  {
    category: "Payment",
    question: "Can I order gifts for special occasions?",
    answer:
      "Absolutely! You can explore gifts for birthdays, anniversaries, weddings, festivals and other special moments."
  }
];

function FAQs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Orders", "Delivery", "Products", "Payment"];

  const filteredFAQs = faqData.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || faq.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="faq-page">

      {/* Hero Section */}
      <section className="faq-hero">
        <div className="faq-hero-content">
          <span className="faq-label">WE ARE HERE TO HELP YOU</span>
          <h1>Frequently Asked <span>Questions</span></h1>
          <p>
            Everything you need to know about gifting, orders,
            delivery and making special moments unforgettable.
          </p>
          <a href="#faq-content" className="faq-hero-btn">
            Explore FAQs ↓
          </a>
        </div>

        <div className="faq-hero-decoration">
          <span>🎁</span>
          <span>💝</span>
          <span>✨</span>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="faq-section" id="faq-content">

        <div className="faq-heading">
          <span>GOT QUESTIONS?</span>
          <h2>We Have <span>Answers!</span></h2>
          <p>Find quick answers to your questions below.</p>
        </div>

        {/* Search */}
        <div className="faq-search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search your question..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveIndex(-1);
            }}
          />
        </div>

        {/* Categories */}
        <div className="faq-categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => {
                setCategory(item);
                setActiveIndex(-1);
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="faq-list">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq, index) => (
              <div
                className={`faq-item ${
                  activeIndex === index ? "faq-active" : ""
                }`}
                key={faq.question}
              >
                <button
                  className="faq-question"
                  onClick={() =>
                    setActiveIndex(
                      activeIndex === index ? -1 : index
                    )
                  }
                >
                  <span>
                    <small>{faq.category}</small>
                    {faq.question}
                  </span>

                  <span className="faq-icon">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </button>

                {activeIndex === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="faq-no-result">
              <span>🎀</span>
              <h3>No questions found!</h3>
              <p>Try another keyword or choose a different category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="faq-contact">
        <div className="faq-contact-icon">💌</div>
        <h2>Still Have Questions?</h2>
        <p>
          Don't worry! Our team is always happy to help you
          find the perfect gift.
        </p>
        <Link to="/contacts" className="faq-contact-btn">
          Contact Us →
        </Link>
      </section>

    </div>
  );
}

export default FAQs;
