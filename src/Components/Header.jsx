
import React from "react";
import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">

        <Link to="/" className="navbar-brand">
          <img
            src="/rk-logo.png"
            alt="RK Gift Shop"
            className="shop-logo"
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav ms-auto">

            {[
              ["Home", "/"],
              ["About", "/about"],
              ["Products", "/products"],
              ["Services", "/services"],
              ["Gallery", "/gallery"],
              ["Testimonials", "/testimonials"],
              ["Contact", "/contacts"]
            ].map(([name, path]) => (
              <li className="nav-item" key={path}>
                <NavLink
                  to={path}
                  end={path === "/"}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                >
                  {name}
                </NavLink>
              </li>
            ))}

          </ul>

          <Link to="/products" className="btn btn-pink ms-lg-3">
            Shop Now
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Header;
