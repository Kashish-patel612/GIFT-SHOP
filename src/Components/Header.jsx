import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useShop } from "../Context/ShopContext";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

const handleMenuClick = (path) => {
  if (location.pathname === path) {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }
};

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
          <img
            src="/rk-logo.png"
            alt="RK Gift Shop Logo"
            className="rk-header-logo-img"
          />
          <span className="rk-brand-pink">RK</span>
          <span className="rk-brand-gold">GIFT SHOP</span>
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
        <Link to="/" onClick={() => {
        closeMenu();
        handleMenuClick("/");
        }}>Home</Link>
        <Link to="/about" onClick={() => {
        closeMenu();
        handleMenuClick("/about");
        }}>About</Link>
       <Link to="/products" onClick={() => {
       closeMenu();
       handleMenuClick("/products");
       }}>Products</Link>
       <Link to="/services" onClick={() => {
       closeMenu();
       handleMenuClick("/services");
       }}>Services</Link>
       <Link to="/gallery" onClick={() => {
       closeMenu();
       handleMenuClick("/gallery");
       }}>Gallery</Link>
       <Link to="/faqs" onClick={() => {
       closeMenu();
       handleMenuClick("/faqs");
       }}>FAQs</Link>
       <Link to="/contact" onClick={() => {
       closeMenu();
       handleMenuClick("/contact");
       }}>Contact Us</Link>
      </nav>

      {/* SIDE MENU */}
      {menuOpen && (
        <div className="rk-menu-overlay" onClick={closeMenu}>
          <aside
            className="rk-side-menu"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rk-side-heading">
              <h2>
                <img
                  src="/rk-logo.png"
                  alt="RK Gift Shop Logo"
                  className="rk-header-logo-img"
                />
                <span className="rk-brand-pink">RK</span>{" "}
                <span className="rk-brand-gold">GIFT SHOP</span>
              </h2>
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
