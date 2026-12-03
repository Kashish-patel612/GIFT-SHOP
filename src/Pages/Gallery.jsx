
import React, { useState } from "react";
import "../App.css";

function Gallery() {
  const [category, setCategory] = useState("All");

  const photos = [
    {
      title: "Luxury Gift Collection",
      type: "Gift Boxes",
      image: "https://novedadesmarizol.com/assets/images/cat_regalos.png",
    },
    {
      title: "Birthday Surprise Box",
      type: "Birthday",
      image: "https://confettigifts.in/cdn/shop/files/TheBirthdayBouquetBox_1_11b0a3bf-3ae3-4fb7-9503-5ed3157ddbfc.jpg?v=1757329898",
    },
    {
      title: "Floral Gift Box",
      type: "Gift Boxes",
      image: "https://static.wixstatic.com/media/b02df3_0f63ef0f0d4742a1a96dd95909a3a33d~mv2.jpg/v1/fill/w_640%2Ch_502%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/b02df3_0f63ef0f0d4742a1a96dd95909a3a33d~mv2.jpg",
    },
    {
      title: "Spring Special Gifts",
      type: "Special",
      image: "https://koala.sh/api/image/v2-138wg4-u7tq2.jpg?dream=&height=832&width=1216",
    },
    {
      title: "Birthday Celebration Hamper",
      type: "Birthday",
      image: "https://www.conservatoryflorists.co.uk/cdn/shop/files/C15461ZS-1.webp?v=1698352728",
    },
    {
      title: "Beautiful Gift Wrapping",
      type: "Special",
      image: "https://pinkpalette.in/cdn/shop/files/Untitleddesign_44242a89-c353-4b00-84d6-a4ed9455faba_1080x.jpg?v=1758607398",
    },
  ];

  const categories = ["All", "Gift Boxes", "Birthday", "Special"];

  const filteredPhotos =
    category === "All"
      ? photos
      : photos.filter((photo) => photo.type === category);

  return (
    <div className="gallery-page">
      <section className="gallery-hero">
        <span className="gallery-tag">✨ RK GIFT SHOP ✨</span>
        <h1>Our Beautiful Gallery</h1>
        <p>
          Little surprises, big smiles! Explore our beautiful collection
          of gifts made with love.
        </p>
      </section>

      <section className="gallery-section container">
        <div className="text-center mb-4">
          <h2>Our Special Collection</h2>
          <p>Every gift tells a beautiful story ❤️</p>
        </div>

        <div className="gallery-filters">
          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item
                  ? "gallery-filter active"
                  : "gallery-filter"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="row g-4">
          {filteredPhotos.map((photo, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className="gallery-card">
                <div className="gallery-image">
                  <img src={photo.image} alt={photo.title} />
                  <div className="gallery-overlay">
                    <span>🎁 {photo.type}</span>
                    <h4>{photo.title}</h4>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery-bottom">
          <h2>Make Every Moment Special 💝</h2>
          <p>Find the perfect gift for your loved ones.</p>
        </div>
      </section>
    </div>
  );
}

export default Gallery;
