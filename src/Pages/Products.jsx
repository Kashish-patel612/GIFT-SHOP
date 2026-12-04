
import React from "react";
import "./Products.css";

function Product() {

  const products = [
    {
      id: 1,
      name: "Luxury Gift Hamper",
      price: 999,
      oldPrice: 1299,
      category: "Gift Hamper",
      image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600",
      tag: "Bestseller"
    },
    {
      id: 2,
      name: "Beautiful Rose Bouquet",
      price: 799,
      oldPrice: 999,
      category: "Flowers",
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600",
      tag: "Popular"
    },
    {
      id: 3,
      name: "Birthday Surprise Box",
      price: 1199,
      oldPrice: 1499,
      category: "Birthday",
      image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600",
      tag: "New"
    },
    {
      id: 4,
      name: "Chocolate Gift Box",
      price: 599,
      oldPrice: 799,
      category: "Chocolate",
      image: "https://images.unsplash.com/photo-1548907040-4d42c5c7b0d5?w=600",
      tag: "Special"
    },
    {
      id: 5,
      name: "Cute Teddy Bear",
      price: 699,
      oldPrice: 899,
      category: "Teddy",
      image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=600",
      tag: "Popular"
    },
    {
      id: 6,
      name: "Premium Gift Package",
      price: 1499,
      oldPrice: 1799,
      category: "Gift Hamper",
      image: "https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=600",
      tag: "Premium"
    },
    {
      id: 7,
      name: "Pink Flower Bouquet",
      price: 899,
      oldPrice: 1099,
      category: "Flowers",
      image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600",
      tag: "New"
    },
    {
      id: 8,
      name: "Love Surprise Gift",
      price: 1099,
      oldPrice: 1399,
      category: "Anniversary",
      image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=600",
      tag: "Special"
    }
  ];

  const [selectedCategory, setSelectedCategory] = React.useState("All");

  const categories = [
    "All", "Gift Hamper", "Flowers", "Birthday",
    "Chocolate", "Teddy", "Anniversary"
  ];

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <>
      {/* Product Banner */}
      <section className="product-banner text-center">
        <div className="container">
          <h1>Our Beautiful Gifts 🎁</h1>
          <p>Home / Products</p>
          <h5>Find Something Special For Someone Special!</h5>
        </div>
      </section>

      {/* Products Section */}
      <section className="container py-5">

        <div className="text-center mb-4">
          <span className="product-subtitle">OUR COLLECTION</span>
          <h2 className="product-heading">Explore Our Products</h2>
          <p>Beautiful gifts made to spread happiness.</p>
        </div>

        {/* Category Buttons */}
        <div className="category-buttons text-center mb-5">
          {categories.map(category => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? "category-btn active"
                  : "category-btn"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Cards */}
        <div className="row g-4">

          {filteredProducts.map(product => (
            <div className="col-6 col-md-4 col-lg-3" key={product.id}>

              <div className="shop-product-card">

                <div className="product-image-box">

                  <span className="product-badge">
                    {product.tag}
                  </span>

                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />

                </div>

                <div className="product-info text-center">

                  <small>{product.category}</small>

                  <h5>{product.name}</h5>

                  <div className="product-price">
                    ₹{product.price}
                    <del>₹{product.oldPrice}</del>
                  </div>

                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      "Hello, I want to order " + product.name
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="buy-button"
                  >
                    Order Now →
                  </a>

                </div>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* Bottom Banner */}
      <section className="product-bottom text-center">
        <div className="container">
          <h2>Gift Happiness, Share Love! ❤️</h2>
          <p>Make every celebration unforgettable with our special gifts.</p>
        </div>
      </section>
    </>
  );
}

export default Product;
