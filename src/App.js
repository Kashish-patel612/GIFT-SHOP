
import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Footer from "./Components/Footer";
import CTA from "./Components/CTA";
import FAQs from "./Components/FAQs";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Products from "./Pages/Products";
import Services from "./Pages/Services";
import Gallery from "./Pages/Gallery";
import Testimonials from "./Pages/Testimonials";
import Contacts from "./Pages/Contacts";

import "./App.css";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/contact" element={<Contacts />} />
      </Routes>

      <CTA />
      <FAQs />
      <Footer />
    </>
  );
}

export default App;
