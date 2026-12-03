import { Link } from "react-router-dom";

function About() {
  return (
    <>
      <div className="page-title">
        <h1>About Us</h1>
        <p>Know More About Giftora</p>
      </div>

      <section className="container py-5">
        <div className="row align-items-center">

          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800"
              className="img-fluid rounded"
              alt="Beautiful gifts"
            />
          </div>

          <div className="col-md-6">
            <h2>Welcome To Giftora</h2>

            <p>
              Giftora is your perfect destination for beautiful
              and creative gifts.
            </p>

            <p>
              We provide birthday gifts, anniversary gifts,
              personalized gifts and many more products.
              Our mission is to make every celebration special.
            </p>

            <Link to="/products" className="btn btn-danger">
              View Products
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}

export default About;