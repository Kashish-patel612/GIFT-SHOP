
import React from "react";
import { Routes, Route } from "react-router-dom";

// Components
import Header from "./Components/Header";
import Footer from "./Components/Footer";

// Pages
import Home from "./Pages/Home";
import About from "./Pages/About";
import Products from "./Pages/Products";
import Services from "./Pages/Services";
import Gallery from "./Pages/Gallery";
import Testimonials from "./Pages/Testimonials";
import FAQs from "./Pages/FAQs";
import Contacts from "./Pages/Contacts";

function App() {
  return (
    <>
      {/* Website Header */}
      <Header />

      {/* Website Pages */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/products" element={<Products />} />

          <Route path="/services" element={<Services />} />

          <Route path="/gallery" element={<Gallery />} />

          <Route path="/testimonials" element={<Testimonials />} />

          <Route path="/faqs" element={<FAQs />} />

          <Route path="/contacts" element={<Contacts />} />

          {/* 404 Page */}
          <Route
            path="*"
            element={
              <div className="container text-center py-5">
                <h1>404 - Page Not Found</h1>
                <p>Sorry! This page does not exist.</p>
              </div>
            }
          />
        </Routes>
      </main>

      {/* Website Footer */}
      <Footer />
    </>
  );
}

export default App;
