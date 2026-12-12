
import React from "react";
import "./Contacts.css";

function Contacts() {
  return (
    <section className="rk-contact">
      <div className="rk-contact-heading">
        <span>WE ARE HERE FOR YOU</span>
        <h1>Get In <strong>Touch</strong></h1>
        <p>
          Have a question or looking for the perfect gift?
          We'd love to hear from you!
        </p>
      </div>

      <div className="rk-contact-wrapper">

        <div className="rk-contact-left">
          <h2>Let's Connect!</h2>
          <p className="rk-left-text">
            Your happiness is our priority. Contact us
            for gift ideas, orders and any assistance.
          </p>

          <div className="rk-info-card">
            <div className="rk-icon">📍</div>
            <div>
              <h4>Our Location</h4>
              <p>Vadodara - 390009, Gujarat</p>
            </div>
          </div>

          <div className="rk-info-card">
            <div className="rk-icon">📧</div>
            <div>
              <h4>Email Address</h4>
              <p>rkgiftshop625@gmail.com</p>
            </div>
          </div>

          <div className="rk-info-card">
            <div className="rk-icon">📞</div>
            <div>
              <h4>Phone Number</h4>
              <p>+91 9099477984</p>
            </div>
          </div>

          <div className="rk-contact-social">
            <h4>RK GIFT SHOP</h4>
            <p>Making Every Occasion Special! 🎁</p>
          </div>
        </div>

        <div className="rk-contact-right">
          <h2>Send Us a Message</h2>
          <p>Fill out the form below and connect with us.</p>

          <form onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you! Your message has been submitted.");
            e.target.reset();
          }}>
            <label>Your Name</label>
            <input type="text" placeholder="Enter your name" required />

            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />

            <label>Subject</label>
            <input type="text" placeholder="Enter subject" required />

            <label>Your Message</label>
            <textarea rows="4" placeholder="Write your message..." required></textarea>

            <button type="submit">
              Send Message <span>➜</span>
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default Contacts;
