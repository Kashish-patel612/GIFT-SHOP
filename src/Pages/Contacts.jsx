import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      className="min-vh-100 py-5"
      style={{ background: 'linear-gradient(135deg, #fdeef4 0%, #f9dce8 100%)' }}
    >
      <div className="container">
        {/* Top Navigation Back */}
        <div className="mb-4">
          <Link
            to="/"
            className="btn bg-white rounded-pill px-4 py-2 shadow-sm fw-semibold"
            style={{ color: '#4a2532' }}
          >
            ← Back to Home
          </Link>
        </div>

        <div className="card border-0 rounded-4 shadow-lg overflow-hidden">
          <div className="row g-0">
            
            {/* Left Side: Store Contact Details */}
            <div
              className="col-lg-5 p-4 p-md-5 text-white d-flex flex-column justify-content-between"
              style={{ background: 'linear-gradient(135deg, #d84b7a 0%, #a82e57 100%)' }}
            >
              <div>
                <span className="badge bg-white text-dark rounded-pill px-3 py-2 mb-3">
                  🎁 RK GIFT SHOP
                </span>
                <h2 className="fw-bold mb-3">Contact Details</h2>
                <p className="opacity-75 mb-4">
                  Have a question about custom hampers, bulk wedding orders, or same-day delivery? We’d love to help!
                </p>

                <div className="mb-4">
                  <h6 className="fw-bold mb-1">📍 Store Address</h6>
                  <p className="small opacity-90 mb-0">
                    102 Celebration Hub, RC Dutt Road, Alkapuri, Vadodara, Gujarat 390007
                  </p>
                </div>

                <div className="mb-4">
                  <h6 className="fw-bold mb-1">📞 Phone & WhatsApp</h6>
                  <p className="small opacity-90 mb-0">+91 98765 43210</p>
                </div>

                <div className="mb-4">
                  <h6 className="fw-bold mb-1">✉️ Email Address</h6>
                  <p className="small opacity-90 mb-0">orders@rkgiftshop.com</p>
                </div>

                <div>
                  <h6 className="fw-bold mb-1">⏰ Working Hours</h6>
                  <p className="small opacity-90 mb-0">Monday – Sunday: 10:00 AM – 9:30 PM</p>
                </div>
              </div>
            </div>

            {/* Right Side: Interactive Contact Form */}
            <div className="col-lg-7 bg-white p-4 p-md-5">
              <h3 className="fw-bold mb-2" style={{ color: '#4a2532' }}>
                Send Us a Message
              </h3>
              <p className="text-muted small mb-4">
                Fill out the form below and our team will get back to you shortly.
              </p>

              {submitted ? (
                <div className="alert alert-success rounded-3">
                  <strong>Thank you! ✨</strong> Your message has been sent to RK Gift Shop. We will contact you soon!
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Full Name</label>
                      <input type="text" className="form-control rounded-3" placeholder="Enter your name" required />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Phone Number</label>
                      <input type="tel" className="form-control rounded-3" placeholder="+91 XXXXX XXXXX" required />
                    </div>

                    <div className="col-12">
                      <label className="form-label small fw-semibold">Email Address</label>
                      <input type="email" className="form-control rounded-3" placeholder="you@example.com" required />
                    </div>

                    <div className="col-12">
                      <label className="form-label small fw-semibold">Occasion / Gift Type</label>
                      <select className="form-select rounded-3">
                        <option>Birthday Gift</option>
                        <option>Anniversary Special</option>
                        <option>Wedding / Engagement Hamper</option>
                        <option>Corporate / Bulk Gifts</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label className="form-label small fw-semibold">Message</label>
                      <textarea
                        className="form-control rounded-3"
                        rows="4"
                        placeholder="Describe your gift requirements..."
                        required
                      ></textarea>
                    </div>

                    <div className="col-12 pt-2">
                      <button
                        type="submit"
                        className="btn text-white rounded-pill px-5 py-2 fw-semibold"
                        style={{ background: 'linear-gradient(90deg, #d84b7a 0%, #c03966 100%)' }}
                      >
                        Send Message ✨
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
