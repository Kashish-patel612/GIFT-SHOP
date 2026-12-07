
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./FAQs.css";

function FAQs() {
  const [category, setCategory] = useState("All");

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
    // ORDERS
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

    // PRODUCTS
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

    // PAYMENT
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

    // DELIVERY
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

    // CUSTOMIZATION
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

    // RETURNS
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

  const filteredFaqs =
    category === "All"
      ? faqs
      : faqs.filter((faq) => faq.category === category);

  return (
    <>
      {/* HERO SECTION */}
      <section className="gift-faq-hero text-center text-white">
        <div className="container py-5">
          <span className="badge bg-warning text-dark px-3 py-2 mb-3">
            🎁 RK GIFT SHOP
          </span>

          <h1 className="display-3 fw-bold">
            Frequently Asked Questions
          </h1>

          <p className="lead mt-3">
            Everything you need to know about gifting happiness!
          </p>

          <Link to="/" className="btn btn-warning rounded-pill px-4 mt-3">
            Explore Gifts →
          </Link>
        </div>
      </section>

      {/* FAQ INTRO */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <p className="text-danger fw-bold">WE ARE HERE FOR YOU</p>
          <h2 className="fw-bold">Got Questions? We Have Answers!</h2>
          <p className="text-muted">
            Find answers about products, orders, delivery and personalized gifts.
          </p>
        </div>

        {/* CATEGORY FILTER */}
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`btn rounded-pill px-4 ${
                category === item
                  ? "btn-danger"
                  : "btn-outline-danger"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* ACCORDION QUESTIONS */}
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="accordion" id="giftFaqAccordion">

              {filteredFaqs.map((faq, index) => (
                <div
                  className="accordion-item gift-faq-item mb-3"
                  key={faq.question}
                >
                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button ${
                        index !== 0 ? "collapsed" : ""
                      }`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#giftQuestion${index}`}
                      aria-expanded={index === 0}
                      aria-controls={`giftQuestion${index}`}
                    >
                      <span className="text-danger fw-bold me-3">
                        Q{index + 1}.
                      </span>
                      {faq.question}
                    </button>
                  </h2>

                  <div
                    id={`giftQuestion${index}`}
                    className={`accordion-collapse collapse ${
                      index === 0 ? "show" : ""
                    }`}
                    data-bs-parent="#giftFaqAccordion"
                  >
                    <div className="accordion-body text-muted">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="container pb-5">
        <div className="gift-faq-cta text-center text-white rounded-4 p-5">
          <h2 className="fw-bold">Still Have Questions? 💝</h2>

          <p className="mt-3">
            Need help choosing the perfect gift? We are happy to help!
          </p>

          <Link
            to="/contact"
            className="btn btn-warning rounded-pill px-5 mt-2"
          >
            Contact Us →
          </Link>
        </div>
      </section>
    </>
  );
}

export default FAQs;
