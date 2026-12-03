
import React from "react";

function FAQs() {
  return (
    <section className="container py-5">
      <h2 className="text-center mb-4">
        Frequently Asked Questions
      </h2>

      <div className="accordion" id="faq">

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button"
              data-bs-toggle="collapse"
              data-bs-target="#faq1">
              Do you provide gift wrapping?
            </button>
          </h2>
          <div id="faq1" className="accordion-collapse collapse show"
            data-bs-parent="#faq">
            <div className="accordion-body">
              Yes, we provide beautiful gift wrapping.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed"
              data-bs-toggle="collapse"
              data-bs-target="#faq2">
              Can I order birthday gifts?
            </button>
          </h2>
          <div id="faq2" className="accordion-collapse collapse"
            data-bs-parent="#faq">
            <div className="accordion-body">
              Yes, we have special birthday gift collections.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed"
              data-bs-toggle="collapse"
              data-bs-target="#faq3">
              Do you provide personalized gifts?
            </button>
          </h2>
          <div id="faq3" className="accordion-collapse collapse"
            data-bs-parent="#faq">
            <div className="accordion-body">
              Yes, contact us for personalized gift options.
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default FAQs;
