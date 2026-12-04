
import React from "react";

const products = [
  { name: "Luxury Gift Hamper", price: "₹999", img: "photo-1549465220-1a8b9238cd48" },
  { name: "Rose Flower Bouquet", price: "₹799", img: "photo-1490750967868-88aa4486c946" },
  { name: "Chocolate Gift Box", price: "₹499", img: "photo-1548907040-4d42c5c7b0d5" },
  { name: "Birthday Surprise Box", price: "₹899", img: "photo-1513201099705-a9746e1e201f" },
  { name: "Cute Teddy Bear", price: "₹599", img: "photo-1559454403-b8fb88521f11" },
  { name: "Premium Gift Pack", price: "₹1199", img: "photo-1513883049090-d0b7439799bf" }
];

function Product() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <span className="section-tag">OUR PRODUCTS</span>
        <h1 className="section-title">Find Your Perfect Gift</h1>
        <p>Thoughtful gifts for the people you love.</p>
      </div>

      <div className="row g-4">
        {products.map((p, i) => (
          <div className="col-sm-6 col-lg-4" key={i}>
            <div className="product-card">
              <img
                src={`https://images.unsplash.com/${p.img}?w=600`}
                alt={p.name}
              />
              <div className="p-3 text-center">
                <h5>{p.name}</h5>
                <h6 className="price">{p.price}</h6>
                <button
                  className="btn gift-btn"
                  onClick={() => alert("Thank you for your interest in " + p.name)}
                >
                  Order Now →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Product;
