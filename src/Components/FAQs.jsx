
import React from "react";
import { Link } from "react-router-dom";

function FAQs() {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">Frequently Asked Questions</h1>

      <div className="accordion" id="faq">
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button" data-bs-toggle="collapse"
              data-bs-target="#question1">
              What types of gifts are available?
            </button>
          </h2>
          <div id="question1" className="accordion-collapse collapse show">
            <div className="accordion-body">
              We offer birthday gifts, anniversary gifts, flowers,
              teddy bears and gift hampers.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed"
              data-bs-toggle="collapse" data-bs-target="#question2">
              Do you provide gift wrapping?
            </button>
          </h2>
          <div id="question2" className="accordion-collapse collapse">
            <div className="accordion-body">
              Yes, we provide beautiful gift wrapping.
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-4">
        <Link to="/contacts" className="btn btn-danger">
          Contact Us
        </Link>
      </div>
    </div>
  );
}

export default FAQs;
