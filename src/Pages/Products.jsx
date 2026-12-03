
import React, { useState } from "react";

function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const products = [
    {
      name: "Birthday Gift Box",
      price: 599,
      category: "Birthday",
      image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600"
    },
    {
      name: "Love Gift Hamper",
      price: 899,
      category: "Anniversary",
      image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=600"
    },
    {
      name: "Flower Bouquet",
      price: 499,
      category: "Flowers",
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600"
    },
    {
      name: "Surprise Gift",
      price: 699,
      category: "Birthday",
      image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600"
    },
    {
      name: "Romantic Gift",
      price: 799,
      category: "Anniversary",
      image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600"
    },
    {
      name: "Flower Collection",
      price: 399,
      category: "Flowers",
      image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600"
    }
  ];

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || item.category === category)
  );

  return (
    <section className="container py-5">

      <h1 className="text-center pink-text">
        Our Gift Collection 🎁
      </h1>

      <input
        type="text"
        className="form-control my-4"
        placeholder="Search your favourite gift..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="text-center mb-4">
        {["All", "Birthday", "Anniversary", "Flowers"].map((item) => (
          <button
            key={item}
            className={`btn m-2 ${
              category === item ? "btn-pink" : "btn-outline-danger"
            }`}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="row g-4">

        {filteredProducts.map((item, index) => (
          <div className="col-md-4" key={index}>
            <div className="card product-card h-100">

              <img
                src={item.image}
                className="product-image"
                alt={item.name}
              />

              <div className="card-body text-center">
                <h5>{item.name}</h5>
                <h4 className="pink-text">₹{item.price}</h4>

                <button
                  className="btn btn-pink"
                  onClick={() => alert(item.name + " selected!")}
                >
                  View Product
                </button>
              </div>

            </div>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <p className="text-center">No products found.</p>
        )}

      </div>
    </section>
  );
}

export default Products;
