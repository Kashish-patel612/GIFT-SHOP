<<<<<<< HEAD
import React from "react";
import { Link } from "react-router-dom";
=======

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../Context/ShopContext";
>>>>>>> 84fe8bab3ab3d1dd06ad2bb8fd6567221900447d
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

<<<<<<< HEAD
      <nav className="custom-header">
        <div className="header-container">
=======
  const { cartCount, wishlistCount } = useShop();

  const closeMenu = () => setMenuOpen(false);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/products?search=${encodeURIComponent(search.trim())}`);
    setSearch("");
  };

  return (
    <header className="rk-header">
      {/* FIRST ROW */}
      <div className="rk-topbar">
        <button
          className="rk-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open menu"
        >
          ☰
        </button>

        <Link to="/" className="rk-logo" onClick={closeMenu}>
          <span className="rk-gift-icon">🎁</span>
          <span>RK Gift Shop</span>
          <span className="rk-logo-heart">♡</span>
        </Link>

        <form className="rk-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for gifts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" aria-label="Search">⌕</button>
        </form>

        <Link to="/wishlist" className="rk-header-icon" title="Wishlist">
          <span>♡</span>
          <small>{wishlistCount}</small>
        </Link>

        <Link to="/cart" className="rk-header-icon" title="Cart">
          <span>🛒</span>
          <small>{cartCount}</small>
        </Link>

        <button
          className="rk-profile-btn"
          onClick={() => alert("Profile page coming soon!")}
          title="Profile"
        >
          ●
        </button>
      </div>

      
<nav className="rk-nav">
  <Link to="/" onClick={closeMenu}>Home</Link>
  <Link to="/about" onClick={closeMenu}>About</Link>
  <Link to="/products" onClick={closeMenu}>Products</Link>
  <Link to="/services" onClick={closeMenu}>Services</Link>
  <Link to="/gallery" onClick={closeMenu}>Gallery</Link>
  <Link to="/faqs" onClick={closeMenu}>FAQs</Link>
  <Link to="/contact" onClick={closeMenu}>Contact Us</Link>
</nav>
>>>>>>> 84fe8bab3ab3d1dd06ad2bb8fd6567221900447d

      

      {/* SIDE MENU */}
      {menuOpen && (
        <div className="rk-menu-overlay" onClick={closeMenu}>
          <aside
            className="rk-side-menu"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rk-side-heading">
              <h2>🎁 RK Gift Shop</h2>
              <button onClick={closeMenu}>✕</button>
            </div>

            <Link to="/" onClick={closeMenu}>🏠 Home</Link>
            <Link to="/about" onClick={closeMenu}>ℹ️ About</Link>
            <Link to="/products" onClick={closeMenu}>🎁 Products</Link>
            <Link to="/gallery" onClick={closeMenu}>🖼️ Gallery</Link>
            <Link to="/services" onClick={closeMenu}>✨ Services</Link>
            <Link to="/faqs" onClick={closeMenu}>❓ FAQs</Link>
            <Link to="/contact" onClick={closeMenu}>📞 Contact Us</Link>
            <Link to="/wishlist" onClick={closeMenu}>❤️ Wishlist</Link>
            <Link to="/cart" onClick={closeMenu}>🛒 Cart</Link>
          </aside>
        </div>
<<<<<<< HEAD
      </nav>

      <div className="top-line">
        Welcome to RK Gift Shop | Make Every Moment Special
      </div>

    </div>
=======
      )}
    </header>
>>>>>>> 84fe8bab3ab3d1dd06ad2bb8fd6567221900447d
  );
}

export default Header;
