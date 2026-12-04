
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./FAQs.css";

const faqData = [
  {
    category: "Orders",
    question: "How can I place an order?",
    answer:
      "Visit our Products page, select your favourite gift and contact our team to confirm your order."
  },
  {
    category: "Orders",
    question: "Can I customize my gifts?",
    answer:
      "Yes! You can ask us about personalized gifts, special messages and gift arrangements. Customization depends on product availability."
  },
  {
    category: "Delivery",
    question: "Do you provide home delivery?",
    answer:
      "Delivery options depend on your location. Please contact us to check whether delivery is available in your area."
  },
  {
    category: "Delivery",
    question: "How long does delivery take?",
    answer:
      "Delivery time depends on your selected product and location. Our team will confirm the estimated delivery time."
  },
  {
    category: "Payment",
    question: "What payment methods are available?",
    answer:
      "Please contact our team to confirm the currently available payment methods before placing your order."
  },
  {
    category: "Payment",
    question: "Can I cancel my order?",
    answer:
      "Please contact us as soon as possible. Cancellation depends on the order preparation and dispatch status."
  },
  {
    category: "Products",
    question: "What types of gifts do you offer?",
    answer:
      "We offer gift ideas for birthdays, anniversaries, special celebrations, flowers, teddy bears and gift hampers."
  },
  {
    category: "Products",
    question: "Are the product images accurate?",
    answer:
      "We try to show accurate product pictures. Slight differences in colours, decorations or packaging may occur."
  }
];

function FAQs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Orders",
    "Delivery",
    "Payment",
    "Products"
  ];

  const filteredFAQs = faqData.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || faq.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="rk-faq-page">

      {/* Hero Banner */}
      <section className="faq-hero">
        <div className="container text-center">
          <span className="faq-top-label">
            🎀 WE ARE HERE TO HELP
          </span>

          <h1>
            Frequently Asked <span>Questions</span>
          </h1>

          <p>
            Find answers to your questions about gifts,
            orders, delivery and more.
          </p>

          <div className="faq-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <strong>FAQs</strong>
          </div>
        </div>
      </section>

      {/* FAQ Main Section */}
      <section className="container faq-main">

        <div className="faq-heading text-center">
          <span>GOT QUESTIONS?</span>
          <h2>We Have <b>Answers!</b></h2>
          <p>Everything you need to know about RK Gift Shop.</p>
        </div>

        {/* Search Box */}
        <div className="row justify-content-center mb-4">
          <div className="col-lg-7">
            <div className="faq-search-box">
              <span>🔍</span>
              <input
                type="text"
                className="form-control"
                placeholder="Search your question..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setActiveIndex(-1);
                }}
              />
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="faq-filter">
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

        {/* Bootstrap Accordion */}
        <div className="row justify-content-center">
          <div className="col-lg-9">

            {filteredFAQs.length > 0 ? (
              <div className="accordion rk-accordion">
                {filteredFAQs.map((faq, index) => (
                  <div className="accordion-item" key={faq.question}>

                    <h2 className="accordion-header">
                      <button
                        className={`accordion-button ${
                          activeIndex === index ? "" : "collapsed"
                        }`}
                        type="button"
                        aria-expanded={activeIndex === index}
                        onClick={() =>
                          setActiveIndex(
                            activeIndex === index ? -1 : index
                          )
                        }
                      >
                        <span className="faq-question-content">
                          <small>{faq.category}</small>
                          {faq.question}
                        </span>
                      </button>
                    </h2>

                    <div
                      className={`accordion-collapse collapse ${
                        activeIndex === index ? "show" : ""
                      }`}
                    >
                      <div className="accordion-body">
                        {faq.answer}
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="faq-empty text-center">
                <div>🎁</div>
                <h4>No Questions Found!</h4>
                <p>Try searching with another keyword.</p>
                <button
                  className="faq-reset-btn"
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                    setActiveIndex(0);
                  }}
                >
                  Show All Questions
                </button>
              </div>
            )}

          </div>
        </div>

      </section>

      {/* Contact Section */}
      <section className="container faq-contact-section">
        <div className="faq-contact-card text-center">
          <div className="faq-contact-icon">💌</div>

          <h2>Still Have Questions?</h2>

          <p>
            Our team is always happy to help you find
            the perfect gift for your special moments.
          </p>

          <Link to="/contacts" className="btn faq-contact-btn">
            Contact Us →
          </Link>
        </div>
      </section>

    </div>
  );
}

export default FAQs;
