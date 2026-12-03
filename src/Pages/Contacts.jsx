
import React, { useState } from "react";

function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  };

  return (
    <section className="container py-5">
      <h1 className="text-center pink-text mb-4">
        Contact Us 💗
      </h1>

      <div className="col-md-7 mx-auto">
        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            className="form-control mb-3"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            className="form-control mb-3"
            placeholder="Enter Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            className="form-control mb-3"
            placeholder="Enter Your Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            className="form-control mb-3"
            rows="5"
            placeholder="Enter Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn btn-pink w-100">
            Send Message
          </button>

          {success && (
            <div className="alert alert-success mt-3">
              Thank you! Your message has been submitted.
            </div>
          )}

        </form>
      </div>
    </section>
  );
}

export default Contacts;
