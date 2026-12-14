import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./FAQs.css";

function FAQs() {
  const [category, setCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState(0);

  const categories = [
    "All",
    "Orders",
    "Products",
    "Payment",
    "Delivery",
    "Customization",
    "Returns"
  ];

  const faqs = [
    {
      category: "Orders",
      question: "How can I place an order?",
      answer: "You can explore our products, select your favourite gift and contact our team to place an order."
    },
    {
      category: "Orders",
      question: "Can I order gifts online?",
      answer: "Yes! You can browse our gift collection online and contact us to confirm your order."
    },
    {
      category: "Orders",
      question: "Can I order gifts for someone else?",
      answer: "Absolutely! You can order a gift for your friends, family members or loved ones."
    },
    {
      category: "Orders",
      question: "Can I change my order after placing it?",
      answer: "Please contact our team as soon as possible. Changes depend on the order preparation status."
    },
    {
      category: "Orders",
      question: "Will I receive an order confirmation?",
      answer: "Our team will confirm your order and share the available order details with you."
    },
    {
      category: "Products",
      question: "What types of gifts are available?",
      answer: "We offer photo frames, soft toys, gift hampers, mugs, flowers, accessories and many more special gifts."
    },
    {
      category: "Products",
      question: "Do you have birthday gifts?",
      answer: "Yes! We have beautiful birthday gifts for children, friends, family and special people."
    },
    {
      category: "Products",
      question: "Do you sell anniversary gifts?",
      answer: "Yes! Explore romantic gifts, personalized photo frames, couple gifts and surprise hampers."
    },
    {
      category: "Products",
      question: "Are gifts available for all age groups?",
      answer: "Yes! Our collection includes gifts for kids, teenagers, adults and senior family members."
    },
    {
      category: "Products",
      question: "Can I see product photos before ordering?",
      answer: "Yes! You can check the product photos and details before confirming your purchase."
    },
    {
      category: "Payment",
      question: "Which payment methods do you accept?",
      answer: "Please contact our team to confirm the currently available payment options."
    },
    {
      category: "Payment",
      question: "Is cash on delivery available?",
      answer: "Cash on delivery availability depends on your location and order details. Please confirm with our team."
    },
    {
      category: "Payment",
      question: "Will I get a payment receipt?",
      answer: "Our team can provide payment confirmation according to the payment method used."
    },
    {
      category: "Payment",
      question: "Are there any additional charges?",
      answer: "Any delivery fees or additional charges will be communicated before order confirmation."
    },
    {
      category: "Delivery",
      question: "Do you provide home delivery?",
      answer: "Delivery availability depends on your location. Contact us to check delivery options."
    },
    {
      category: "Delivery",
      question: "How many days does delivery take?",
      answer: "Delivery time depends on the product, customization requirements and delivery location."
    },
    {
      category: "Delivery",
      question: "Can I send a gift directly to someone?",
      answer: "Yes! Share the recipient's delivery details with our team when placing your order."
    },
    {
      category: "Delivery",
      question: "Can I request urgent delivery?",
      answer: "Urgent delivery may be possible depending on product availability and location."
    },
    {
      category: "Delivery",
      question: "Can I track my gift order?",
      answer: "Contact our team for the latest updates about your order and delivery status."
    },
    {
      category: "Customization",
      question: "Can I personalize a gift?",
      answer: "Yes! Selected products can be customized with names, photos, messages or special designs."
    },
    {
      category: "Customization",
      question: "Can I print my photo on a gift?",
      answer: "Yes! Photo printing may be available on selected products such as mugs and photo frames."
    },
    {
      category: "Customization",
      question: "Can I add a special message?",
      answer: "Yes! You can request a personalized message or greeting card with eligible gifts."
    },
    {
      category: "Customization",
      question: "Can I create a customized gift hamper?",
      answer: "Yes! You can discuss your preferred items, theme and budget with our team."
    },
    {
      category: "Returns",
      question: "Can I return a purchased gift?",
      answer: "Returns depend on the product type and store return policy. Customized products may have different conditions."
    },
    {
      category: "Returns",
      question: "What if I receive a damaged product?",
      answer: "Please contact our team with clear photos of the damaged product and packaging as soon as possible."
    },
    {
      category: "Returns",
      question: "Can I exchange a gift?",
      answer: "Exchange requests are subject to product condition and our store exchange policy."
    },
    {
      category: "Returns",
      question: "Can I cancel my order?",
      answer: "Cancellation depends on the order preparation and customization status. Contact us quickly for assistance."
    },
    {
      category: "Returns",
      question: "How can I contact customer support?",
      answer: "Visit our Contact page or email us at rkgiftshop625@gmail.com for assistance."
    }
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = category === "All" || faq.category === category;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleItem = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="faq-page">
      {/* HERO SECTION */}
      <section className="gift-faq-hero">
        <div className="hero-inner">
          <span className="badge">🎁 RK GIFT SHOP HELP CENTER</span>
          <h1>Frequently Asked Questions</h1>
          <p>Everything you need to know about gifting happiness!</p>
          <Link to="/products" className="btn">
            Explore Gifts →
          </Link>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="faq-main-container">
        <div className="faq-intro">
          <span className="faq-sub">WE ARE HERE FOR YOU</span>
          <h2>Got Questions? We Have Answers!</h2>
          <p>Find quick answers about products, orders, delivery and personalized gifts.</p>

          {/* SEARCH INPUT */}
          <div className="faq-search-wrapper">
            <input
              type="text"
              placeholder="🔍 Search any question (e.g., delivery, photo frame, hamper)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenIndex(0);
              }}
            />
          </div>
        </div>

        {/* CATEGORY FILTER */}
        <div className="faq-category-bar">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => {
                setCategory(item);
                setOpenIndex(0);
              }}
              className={`gift-faq-category ${category === item ? "active" : ""}`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* 2-COLUMN 3D ACCORDION GRID */}
        <div className="faq-grid-wrapper">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const num = index + 1 < 10 ? `0${index + 1}` : index + 1;
              return (
                <div
                  className={`gift-faq-item ${isOpen ? "is-open" : ""}`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(index)}
                    className="faq-q-btn"
                  >
                    <div className="faq-q-title">
                      <span className="faq-num-badge">{num}</span>
                      <span>{faq.question}</span>
                    </div>
                    <span className="faq-toggle-icon">{isOpen ? "−" : "+"}</span>
                  </button>

                  {isOpen && (
                    <div className="faq-a-body">
                      <span className="faq-cat-chip">{faq.category}</span>
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="faq-empty-box">
              <p>No matching questions found. Try another keyword or contact us directly!</p>
            </div>
          )}
        </div>

        {/* BOTTOM CTA */}
        <div className="gift-faq-cta">
          <h2>Still Have Questions?</h2>
          <p>
            We are always happy to help you choose the perfect gift for your loved ones!
          </p>
          <Link to="/contact" className="btn">
            Contact Us Today →
          </Link>
        </div>
      </section>
    </div>
  );
}

export default FAQs;
