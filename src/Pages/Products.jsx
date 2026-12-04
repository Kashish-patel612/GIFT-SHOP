
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Products.css";

const productData = [
  {
    id: 1,
    name: "Luxury Birthday Gift Box",
    category: "Birthday",
    price: 999,
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600",
    tag: "BEST SELLER"
  },
  {
    id: 2,
    name: "Beautiful Rose Bouquet",
    category: "Flowers",
    price: 799,
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600",
    tag: "POPULAR"
  },
  {
    id: 3,
    name: "Cute Teddy Bear",
    category: "Teddy",
    price: 599,
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=600",
    tag: "SPECIAL"
  },
  {
    id: 4,
    name: "Romantic Anniversary Gift",
    category: "Anniversary",
    price: 1299,
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600",
    tag: "NEW"
  },
  {
    id: 5,
    name: "Premium Gift Hamper",
    category: "Hampers",
    price: 1499,
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600",
    tag: "TRENDING"
  },
  {
    id: 6,
    name: "Birthday Surprise Box",
    category: "Birthday",
    price: 899,
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600",
    tag: "POPULAR"
  },
  {
    id: 7,
    name: "Pink Flower Arrangement",
    category: "Flowers",
    price: 1099,
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600",
    tag: "SPECIAL"
  },
  {
    id: 8,
    name: "Premium Celebration Hamper",
    category: "Hampers",
    price: 1799,
    image: "https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=600",
    tag: "EXCLUSIVE"
  }
];

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const categories = [
    "All",
    "Birthday",
    "Anniversary",
    "Flowers",
    "Teddy",
    "Hampers"
  ];

  // Search and category filter
  let filteredProducts = productData.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Sorting
  if (sort === "low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  } else if (sort === "high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  } else if (sort === "name") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.name.localeCompare(b.name)
    );
  }

  // Add to cart
  const addToCart = (product) => {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  };

  // Wishlist
  const toggleWishlist = (id) => {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="rk-products-page">

      {/* Products Hero */}
      <section className="products-hero">
        <div className="container text-center">
          <span>🎀 OUR BEAUTIFUL COLLECTION</span>
          <h1>Find The Perfect <b>Gift!</b></h1>
          <p>
            Every gift has a story. Choose something special
            and make your loved ones smile.
          </p>
          <Link to="/" className="products-home-link">
            Home
          </Link>
          <span className="breadcrumb-separator"> / </span>
          <span className="breadcrumb-current">Products</span>
        </div>
      </section>

      {/* Products Section */}
      <section className="container products-main">

        {/* Heading */}
        <div className="products-heading">
          <div>
            <span>MADE WITH LOVE 💗</span>
            <h2>Our <b>Gift Collection</b></h2>
            <p>Discover gifts for every occasion.</p>
          </div>

          <div className="cart-counter">
            🛒 Cart: <strong>{cartCount}</strong>
          </div>
        </div>

        {/* Search and Sorting */}
        <div className="row g-3 mb-4">
          <div className="col-md-8">
            <input
              type="text"
              className="form-control product-search"
              placeholder="🔍 Search your favourite gift..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-4">
            <select
              className="form-select product-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Sort: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Category Filters */}
        <div className="product-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category ? "active" : ""
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Count */}
        <div className="product-result-count">
          Showing {filteredProducts.length} products
        </div>

        {/* Product Cards */}
        <div className="row g-4">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="col-lg-3 col-md-4 col-sm-6" key={product.id}>
                <div className="product-card">

                  <div className="product-image">
                    <img src={product.image} alt={product.name} />

                    <span className="product-tag">
                      {product.tag}
                    </span>

                    <button
                      className={`wishlist-btn ${
                        wishlist.includes(product.id) ? "liked" : ""
                      }`}
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="Toggle wishlist"
                    >
                      {wishlist.includes(product.id) ? "♥" : "♡"}
                    </button>
                  </div>

                  <div className="product-details">
                    <small>{product.category}</small>
                    <h5>{product.name}</h5>

                    <div className="product-price">
                      ₹{product.price.toLocaleString("en-IN")}
                    </div>

                    <button
                      className="add-cart-btn"
                      onClick={() => addToCart(product)}
                    >
                      + Add To Cart
                    </button>
                  </div>

                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <h3>🎁 No products found!</h3>
              <p>Try another search or category.</p>
              <button
                className="add-cart-btn"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                }}
              >
                Show All Products
              </button>
            </div>
          )}
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="cart-summary mt-5">
            <h3>🛍️ Your Shopping Cart</h3>

            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <span>{item.name} × {item.quantity}</span>
                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            ))}

            <hr />

            <h4>
              Total: ₹{cartTotal.toLocaleString("en-IN")}
            </h4>

            <button
              className="checkout-btn"
              onClick={() =>
                alert("Thank you! Please contact us to complete your order.")
              }
            >
              Proceed to Checkout →
            </button>
          </div>
        )}

      </section>

      {/* Bottom Banner */}
      <section className="products-bottom-banner">
        <div className="container text-center">
          <h2>Make Every Gift Memorable! 💝</h2>
          <p>Choose happiness. Choose RK Gift Shop.</p>
          <Link to="/contacts" className="banner-contact-btn">
            Contact Us →
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Products;
