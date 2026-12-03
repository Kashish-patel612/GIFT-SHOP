
import React, { useState } from "react";
import "../App.css";

function Products() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "Luxury Birthday Box",
      price: 799,
      oldPrice: 999,
      category: "Birthday",
      emoji: "🎂",
      tag: "BEST SELLER",
      image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=700"
    },
    {
      id: 2,
      name: "Romantic Love Hamper",
      price: 1299,
      oldPrice: 1599,
      category: "Anniversary",
      emoji: "💝",
      tag: "POPULAR",
      image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=700"
    },
    {
      id: 3,
      name: "Beautiful Flower Bouquet",
      price: 599,
      oldPrice: 799,
      category: "Flowers",
      emoji: "💐",
      tag: "SPECIAL",
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700"
    },
    {
      id: 4,
      name: "Cute Teddy Bear",
      price: 499,
      oldPrice: 699,
      category: "Teddy",
      emoji: "🧸",
      tag: "TRENDING",
      image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=700"
    },
    {
      id: 5,
      name: "Premium Gift Hamper",
      price: 1499,
      oldPrice: 1799,
      category: "Hampers",
      emoji: "🎁",
      tag: "NEW",
      image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=700"
    },
    {
      id: 6,
      name: "Birthday Surprise Box",
      price: 899,
      oldPrice: 1099,
      category: "Birthday",
      emoji: "🎀",
      tag: "POPULAR",
      image: "https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=700"
    },
    {
      id: 7,
      name: "Anniversary Special",
      price: 1199,
      oldPrice: 1499,
      category: "Anniversary",
      emoji: "❤️",
      tag: "BEST SELLER",
      image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=700"
    },
    {
      id: 8,
      name: "Pink Rose Collection",
      price: 699,
      oldPrice: 899,
      category: "Flowers",
      emoji: "🌹",
      tag: "SPECIAL",
      image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=700"
    }
  ];

  // SEARCH AND CATEGORY FILTER

  let filteredProducts = products.filter((item) => {
    return (
      item.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || item.category === category)
    );
  });

  // SORT PRODUCTS

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "name") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  // ADD TO CART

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

  // WISHLIST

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

  return (
    <div className="products-page">

      {/* TOP BANNER */}

      <section className="products-banner">
        <div className="container text-center">

          <span>🎀 THE ART OF GIFTING 🎀</span>

          <h1>
            Our Beautiful <span>Gift Collection</span>
          </h1>

          <p>
            Find the perfect surprise and make every
            special moment unforgettable.
          </p>

          <div className="product-cart-info">
            🛒 Your Cart: <strong>{cartCount}</strong> Items
            <span className="mx-3">|</span>
            ❤️ Wishlist: <strong>{wishlist.length}</strong>
          </div>

        </div>
      </section>


      {/* SEARCH AND FILTER */}

      <section className="container py-5">

        <div className="product-toolbar row g-3 align-items-center">

          <div className="col-lg-5">
            <input
              type="text"
              className="form-control product-search"
              placeholder="🔍 Search your favourite gifts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-lg-4">
            <select
              className="form-select product-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Sort By: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          <div className="col-lg-3 text-lg-end">
            <strong className="pink-text">
              {filteredProducts.length} Products Found
            </strong>
          </div>

        </div>


        {/* CATEGORY BUTTONS */}

        <div className="product-categories text-center my-5">

          {[
            "All",
            "Birthday",
            "Anniversary",
            "Flowers",
            "Teddy",
            "Hampers"
          ].map((item) => (

            <button
              key={item}
              className={`category-btn ${
                category === item ? "selected-category" : ""
              }`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>

          ))}

        </div>


        {/* PRODUCT CARDS */}

        <div className="row g-4">

          {filteredProducts.map((item) => (

            <div className="col-sm-6 col-lg-3" key={item.id}>

              <div className="shop-product-card">

                <div className="shop-product-image">

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <span className="product-tag">
                    {item.tag}
                  </span>

                  <button
                    className={`wishlist-btn ${
                      wishlist.includes(item.id) ? "wish-active" : ""
                    }`}
                    onClick={() => toggleWishlist(item.id)}
                    aria-label="Add to wishlist"
                  >
                    {wishlist.includes(item.id) ? "❤️" : "♡"}
                  </button>

                  <button
                    className="quick-view-btn"
                    onClick={() => setSelectedProduct(item)}
                  >
                    Quick View
                  </button>

                </div>

                <div className="shop-product-details text-center">

                  <span className="product-category">
                    {item.emoji} {item.category}
                  </span>

                  <h5>{item.name}</h5>

                  <div className="product-prices">
                    <strong>₹{item.price}</strong>
                    <del>₹{item.oldPrice}</del>
                  </div>

                  <button
                    className="add-cart-btn"
                    onClick={() => addToCart(item)}
                  >
                    🛒 Add To Cart
                  </button>

                </div>

              </div>

            </div>

          ))}

          {filteredProducts.length === 0 && (
            <div className="col-12 text-center py-5">
              <h2>😔 No Gifts Found</h2>
              <p>Try another search or category.</p>

              <button
                className="add-cart-btn"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                Show All Products
              </button>
            </div>
          )}

        </div>

      </section>


      {/* CART SUMMARY */}

      {cart.length > 0 && (
        <section className="container mb-5">
          <div className="cart-summary">

            <h3>🛒 Your Shopping Cart</h3>

            {cart.map((item) => (
              <div
                className="cart-item"
                key={item.id}
              >
                <span>
                  {item.name} × {item.quantity}
                </span>

                <strong>
                  ₹{item.price * item.quantity}
                </strong>
              </div>
            ))}

            <hr />

            <h4>
              Total: ₹
              {cart.reduce(
                (total, item) =>
                  total + item.price * item.quantity,
                0
              )}
            </h4>

            <button
              className="add-cart-btn"
              onClick={() => {
                alert("Thank you for shopping with RK Gift Shop!");
                setCart([]);
              }}
            >
              Demo Checkout
            </button>

          </div>
        </section>
      )}


      {/* QUICK VIEW POPUP */}

      {selectedProduct && (
        <div className="quick-modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="quick-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div className="p-4">
              <span className="product-category">
                {selectedProduct.category}
              </span>

              <h3>{selectedProduct.name}</h3>

              <h4 className="pink-text">
                ₹{selectedProduct.price}
              </h4>

              <p>
                A beautiful gift selected with love
                to make your special occasion memorable.
              </p>

              <button
                className="add-cart-btn"
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
              >
                🛒 Add To Cart
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Products;
