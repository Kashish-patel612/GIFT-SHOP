
import React from "react";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been submitted.");
    e.target.reset();
  };

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <span className="section-tag">GET IN TOUCH</span>
        <h1 className="section-title">Contact Us</h1>
        <p>We would love to hear from you!</p>
      </div>

      <div className="row g-5">
        <div className="col-md-5">
          <h2>Let's Talk About Gifts!</h2>
          <p>Have questions or need help choosing a gift? Contact our team.</p>

          <div className="contact-info">
            <h5>📍 Our Location</h5>
            <p> Vadodara, Gujarat, India</p>

            <h5>📧 Email Address</h5>
            <p>rkgiftshop625@gmail.com</p>

            <h5>📞 Phone Number</h5>
            <p>+91 7984117414</p>

            <h5>⏰ Working Hours</h5>
            <p>Monday - Saturday: 10 AM - 7 PM</p>
          </div>
        </div>

        <div className="col-md-7">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Your Name</label>
              <input type="text" className="form-control" placeholder="Enter your name" required />
            </div>

            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-control" placeholder="Enter your email" required />
            </div>

            <div className="mb-3">
              <label className="form-label">Subject</label>
              <input type="text" className="form-control" placeholder="Enter subject" required />
            </div>

            <div className="mb-3">
              <label className="form-label">Your Message</label>
              <textarea className="form-control" rows="5" placeholder="Write your message..." required></textarea>
            </div>

            <button type="submit" className="btn gift-btn">
              Send Message →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
