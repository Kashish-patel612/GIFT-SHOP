
import React, { useState } from "react";
import "./Products.css";

const products = [
  {
    id: 1,
    name: "Luxury Gift Box",
    category: "Gift Box",
    price: 899,
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600"
  },
  {
    id: 2,
    name: "Pink Flower Bouquet",
    category: "Flowers",
    price: 599,
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600"
  },
  {
    id: 3,
    name: "Birthday Surprise",
    category: "Birthday",
    price: 999,
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600"
  },
  {
    id: 4,
    name: "Cute Teddy Gift",
    category: "Gift Box",
    price: 749,
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=600"
  },
  {
    id: 5,
    name: "Chocolate Hamper",
    category: "Gift Box",
    price: 499,
    image: "https://images.unsplash.com/photo-1548907040-4d42a3f7e5c4?w=600"
  },
  {
    id: 6,
    name: "Love Special Gift",
    category: "Flowers",
    price: 1199,
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600"
  }
];

function Products() {
  const [category, setCategory] = useState("All");

  const categories = ["All", "Gift Box", "Flowers", "Birthday"];

  const filteredProducts =
    category === "All"
      ? products
      : products.filter(item => item.category === category);

  return (
    <section className="products-section">

      <div className="section-heading">
        <span>✿ OUR SPECIAL COLLECTION ✿</span>
        <h1>Beautiful Gifts For You</h1>
        <p>Make every occasion unforgettable with Wrapora.</p>
      </div>

      <div className="filter-buttons">
        {categories.map(item => (
          <button
            key={item}
            className={category === item ? "active-filter" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.map(item => (
          <div className="gift-card" key={item.id}>

            <div className="gift-image">
              <img src={item.image} alt={item.name} />
              <span className="gift-label">Special Gift</span>
            </div>

            <div className="gift-details">
              <span className="gift-category">{item.category}</span>
              <h3>{item.name}</h3>

              <div className="gift-bottom">
                <h4>₹{item.price}</h4>
                <button
                  onClick={() =>
                    alert(item.name + " selected successfully!")
                  }
                >
                  Buy Now ♡
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Products;
