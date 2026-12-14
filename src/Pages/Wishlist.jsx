
import React from "react";
import { Link } from "react-router-dom";
import { useShop } from "../Context/ShopContext";
import "./Wishlist.css";

function Wishlist() {
  const {
    wishlist,
    removeFromWishlist,
    addToCart
  } = useShop();

  return (
    <div className="wishlist-page">
      <h1>❤️ My Wishlist</h1>
      <p className="wishlist-subtitle">
        Your favourite gifts are saved here!
      </p>

      {wishlist.length === 0 ? (
        <div className="wishlist-empty">
          <div style={{ fontSize: "65px" }}>💝</div>
          <h2>Your Wishlist is Empty!</h2>
          <p>
            You haven't added any gifts to your wishlist yet.
          </p>
          <Link to="/products" className="wishlist-shop-btn">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((product) => (
            <div className="wishlist-card" key={product.id}>
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://placehold.co/400x300?text=Gift+Image";
                }}
              />

              <h3>{product.name}</h3>
              <p>₹{product.price}</p>

              <button
                className="wishlist-cart-btn"
                onClick={() => addToCart(product)}
              >
                🛒 Add to Cart
              </button>

              <button
                className="wishlist-remove-btn"
                onClick={() => removeFromWishlist(product.id)}
              >
                🗑️ Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
