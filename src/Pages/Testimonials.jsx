function Testimonials() {

  const reviews = [
    {
      name: "Priya",
      message: "Beautiful gifts and amazing packaging. Loved it!"
    },
    {
      name: "Rahul",
      message: "Best gift shop. Good quality products."
    },
    {
      name: "Neha",
      message: "I ordered a birthday gift. It was amazing!"
    }
  ];

  return (
    <>
      <div className="page-title">
        <h1>Testimonials</h1>
        <p>What Our Customers Say</p>
      </div>

      <div className="container py-5">

        <div className="row g-4">

          {reviews.map((review, index) => (
            <div className="col-md-4" key={index}>

              <div className="card shadow p-4 text-center h-100">

                <h2 className="text-warning">★★★★★</h2>

                <p>{review.message}</p>

                <h5 className="text-danger">
                  {review.name}
                </h5>

              </div>

            </div>
          ))}

        </div>

      </div>
    </>
  );
}

export default Testimonials;