import React, { useState, useEffect } from "react";
import "./Products.css";
import { useShop } from "../Context/ShopContext";

export const categories = [
  "Birthday",
  "Chocolate",
  "Flowers",
  "Teddy Bear",
  "Personalized",
  "Gift Hampers",
  "Handmade Decoration"
];

export const data = {
  Birthday: [
    ["Birthday Gift Box", 899],
    ["Explosion Box", 999],
    ["Memory Scrapbook", 599],
    ["Paper Bouquet", 499],
    ["Handmade Birthday Card", 199],
    ["Surprise Basket", 799],
    ["Photo Gift Box", 699],
    ["Birthday Decoration", 549],
    ["Birthday Hamper", 1199],
    ["Mini Gift Box", 399]
  ],
  Chocolate: [
    ["Chocolate Bouquet", 599],
    ["Chocolate Basket", 899],
    ["Chocolate Gift Box", 499],
    ["Chocolate Explosion Box", 799],
    ["Chocolate Flowers", 699],
    ["Chocolate Hamper", 999],
    ["Chocolate Jar", 349],
    ["Surprise Chocolate Box", 549],
    ["Chocolate Tray", 749],
    ["Mini Chocolate Hamper", 399]
  ],
  Flowers: [
    ["Paper Rose Bouquet", 499],
    ["Crochet Flower Bouquet", 899],
    ["Sunflower Bouquet", 399],
    ["Handmade Tulip Bouquet", 549],
    ["Felt Flower Arrangement", 699],
    ["Ribbon Rose Bouquet", 599],
    ["Mini Flower Pot", 299],
    ["Daisy Bouquet", 449],
    ["Forever Flower Box", 799],
    ["Customized Bouquet", 999]
  ],
  "Teddy Bear": [
    ["Handmade Teddy", 799],
    ["Crochet Mini Teddy", 499],
    ["Teddy Gift Basket", 999],
    ["Teddy With Heart", 899],
    ["Teddy Keychain", 199],
    ["Teddy Surprise Box", 699],
    ["Teddy Couple", 1199],
    ["Teddy Flower Gift", 749],
    ["Cute Teddy Hamper", 1099],
    ["Personalized Teddy", 999]
  ],
  Personalized: [
    ["Customized Photo Frame", 399],
    ["Memory Book", 599],
    ["Personalized Mug", 349],
    ["Couple Scrapbook", 699],
    ["Message Box", 499],
    ["Photo Album", 799],
    ["Personalized Keychain", 199],
    ["Memory Explosion Box", 899],
    ["Customized Frame", 549],
    ["Love Letter Box", 449]
  ],
  "Gift Hampers": [
    ["Premium Gift Hamper", 1499],
    ["Birthday Basket", 999],
    ["Chocolate Hamper", 899],
    ["Self Care Hamper", 1199],
    ["Mini Surprise Hamper", 599],
    ["Love Gift Basket", 1099],
    ["Festival Hamper", 1299],
    ["Pink Gift Box", 799],
    ["Luxury Gift Basket", 1599],
    ["Customized Hamper", 1399]
  ],
  "Handmade Decoration": [
    ["Paper Lantern", 299],
    ["Wall Hanging", 499],
    ["Dream Catcher", 599],
    ["Decorative Flower Pot", 349],
    ["Photo Holder", 399],
    ["Candle Holder", 449],
    ["Desk Decor", 299],
    ["Decorative Bottle", 349],
    ["Handmade Wall Art", 699],
    ["Customized Name Plate", 799]
  ]
};

export const imageCollections = {
  Birthday: [
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in"
  ],
  Chocolate: [
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in",
    "https://chocomagic.in"
  ],
  Flowers: [
    "/flowers.png",
    "/love.png",
    "/hamper.png",
    "/birthday.png",
    "/anniversary.png",
    "/festival.png",
    "/personalized.png",
    "/teddy.png",
    "/chocolate.png",
    "/rk-gift-shop.png"
  ],
  "Teddy Bear": [
    "/teddy.png",
    "/love.png",
    "/birthday.png",
    "/hamper.png",
    "/anniversary.png",
    "/personalized.png",
    "/flowers.png",
    "/chocolate.png",
    "/festival.png",
    "/rk-gift-shop.png"
  ],
  Personalized: [
    "/personalized.png",
    "/anniversary.png",
    "/love.png",
    "/birthday.png",
    "/hamper.png",
    "/festival.png",
    "/teddy.png",
    "/flowers.png",
    "/chocolate.png",
    "/rk-gift-shop.png"
  ],
  "Gift Hampers": [
    "/hamper.png",
    "/birthday.png",
    "/chocolate.png",
    "/love.png",
    "/festival.png",
    "/anniversary.png",
    "/personalized.png",
    "/teddy.png",
    "/flowers.png",
    "/rk-gift-shop.png"
  ],
  "Handmade Decoration": [
    "/festival.png",
    "/personalized.png",
    "/flowers.png",
    "/anniversary.png",
    "/hamper.png",
    "/birthday.png",
    "/love.png",
    "/teddy.png",
    "/chocolate.png",
    "/rk-gift-shop.png"
  ]
};

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("Birthday");
  const [searchTerm, setSearchTerm] = useState("");
  const shop = useShop();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const currentProducts = (data[selectedCategory] || []).map(([name, price], index) => ({
    id: `${selectedCategory}-${index}`,
    name,
    price,
    category: selectedCategory,
    image: imageCollections[selectedCategory]?.[index] || "/hamper.png"
  }));

  const filteredProducts = currentProducts.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = (product) => {
    if (shop && typeof shop.addToCart === "function") {
      shop.addToCart(product);
    } else {
      alert(`"${product.name}" (₹${product.price}) selected!`);
    }
  };

  return (
    <div className="rk-products-page">
      <section className="rk-prod-hero">
        <div className="rk-prod-hero-inner">
          <span className="rk-prod-badge">🎁 HANDCRAFTED WITH LOVE</span>
          <h1>Our Exclusive Gift Collection</h1>
          <p>Explore 70+ unique hampers, bouquets, personalized frames &amp; surprise boxes.</p>

          <div className="rk-prod-search">
            <input
              type="text"
              placeholder="🔍 Search gifts in this category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="rk-prod-container">
        <div className="rk-prod-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`rk-prod-tab ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => {
                setSelectedCategory(cat);
                setSearchTerm("");
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="rk-prod-grid">
          {filteredProducts.map((product) => (
            <div className="rk-prod-card" key={product.id}>
              <div className="rk-prod-img-wrap">
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    e.target.src = "/hamper.png";
                  }}
                />
                <span className="rk-prod-cat-tag">{product.category}</span>
              </div>

              <div className="rk-prod-info">
                <h3>{product.name}</h3>
                <div className="rk-prod-bottom">
                  <span className="rk-prod-price">₹{product.price}</span>
                  <button
                    className="rk-prod-btn"
                    onClick={() => handleAdd(product)}
                  >
                    Order / Add +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Products;
