import { useState } from "react";

function Contacts() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setForm({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  };

  return (
    <>
      <div className="page-title">
        <h1>Contact Us</h1>
        <p>Get In Touch With Us</p>
      </div>

      <div className="container py-5">

        <div className="row">

          <div className="col-md-5">

            <h2>Contact Information</h2>

            <p>📍 VADODRA, Gujarat, India</p>

            <p>📧 rkgiftshop23@gmail.com</p>

            <p>📞 +91 7984112928</p>

          </div>

          <div className="col-md-7">

            <h2>Send Us A Message</h2>

            {submitted && (
              <div className="alert alert-success">
                Thank you! Your message has been submitted.
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="name"
                placeholder="Enter Your Name"
                className="form-control mb-3"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Enter Your Email"
                className="form-control mb-3"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Enter Your Phone"
                className="form-control mb-3"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <textarea
                name="message"
                placeholder="Enter Your Message"
                className="form-control mb-3"
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
              />

              <button className="btn btn-danger" type="submit">
                Submit
              </button>

            </form>

          </div>

        </div>

      </div>
    </>
  );
}

export default Contacts;