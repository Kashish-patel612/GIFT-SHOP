<<<<<<< HEAD
import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
=======

import React from "react";
import { Routes, Route } from "react-router-dom";
>>>>>>> 84fe8bab3ab3d1dd06ad2bb8fd6567221900447d
import "./App.css";

import Header from "./Components/Header";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Products from "./Pages/Products";
import Services from "./Pages/Services";
import Gallery from "./Pages/Gallery";
import FAQs from "./Pages/FAQs";
import Contacts from "./Pages/Contacts";
import Cart from "./Pages/cart";
import Wishlist from "./Pages/Wishlist";

import { ShopProvider } from "./Context/ShopContext";

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });
  }, [pathname]);

  return (
    <ShopProvider>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/contact" element={<Contacts />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
        </Routes>
      </main>

      <Footer />
    </ShopProvider>
  );
}

export default App;
