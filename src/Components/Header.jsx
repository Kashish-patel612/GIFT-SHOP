
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../Context/ShopContext";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const { cartCount, wishlistCount } = useShop();

  const closeMenu = () => {
    setMenuOpen(false);

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto"
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim() !== "") {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);

      setSearch("");
      setMenuOpen(false);

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "auto"
      });
    }
  };

  const handleLogoClick = () => {
    closeMenu();
  };

  return (
    <header className="rk-header">

      {/* Top Header */}
      <div className="rk-topbar">

        {/* Hamburger */}
        <button
          className="rk-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open menu"
        >
          ☰
        </button>

        {/* Logo */}
        <Link
          to="/"
          className="rk-logo"
          onClick={handleLogoClick}
        >
          <span className="rk-gift-icon">🎁</span>
          <span>RK Gift Shop</span>
          <span className="rk-logo-heart">♡</span>
        </Link>

        {/* Search */}
        <form className="rk-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for gifts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit" aria-label="Search">
            ⌕
          </button>
        </form>

        {/* Wishlist */}
        <Link
          to="/wishlist"
          className="rk-header-icon"
          title="Wishlist"
          onClick={closeMenu}
        >
          <span>♡</span>
          <small>{wishlistCount}</small>
        </Link>

        {/* Cart */}
        <Link
          to="/cart"
          className="rk-header-icon"
          title="Cart"
          onClick={closeMenu}
        >
          <span>🛒</span>
          <small>{cartCount}</small>
        </Link>

        {/* Profile */}
        <button
          className="rk-profile-btn"
          onClick={() => alert("Profile page coming soon!")}
          title="Profile"
        >
          ●
        </button>

      </div>

      {/* Navigation */}
      <nav className="rk-nav">

        <Link to="/" onClick={closeMenu}>Home</Link>

        <Link to="/about" onClick={closeMenu}>About</Link>

        <Link to="/products" onClick={closeMenu}>Products</Link>

        <Link to="/services" onClick={closeMenu}>Services</Link>

        <Link to="/gallery" onClick={closeMenu}>Gallery</Link>

        <Link to="/faqs" onClick={closeMenu}>FAQs</Link>

        <Link to="/contact" onClick={closeMenu}>Contact Us</Link>

      </nav>

      {/* Side Menu */}
      {menuOpen && (
        <div
          className="rk-menu-overlay"
          onClick={closeMenu}
        >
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
      )}

    </header>
  );
}

export default Header;
