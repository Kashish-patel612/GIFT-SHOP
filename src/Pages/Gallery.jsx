
import React from "react";
import "./Gallery.css";

const galleryImages = [
  {
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800",
    title: "Beautiful Gift Boxes"
  },
  {
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800",
    title: "Flower Collection"
  },
  {
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800",
    title: "Birthday Surprises"
  },
  {
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800",
    title: "Luxury Gifts"
  },
  {
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=800",
    title: "Love And Flowers"
  },
  
    {
  image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800",
  title: "Chocolate Hamper"
},
  
  {
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800",
    title: "Special Surprises"
  },
  {
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800",
    title: "Creative Gift Ideas"
  }
];

function Gallery() {
  return (
    <section className="gallery-section">

      <div className="section-heading">
        <span>✿ OUR HAPPY MOMENTS ✿</span>
        <h1>Our Creative Gallery</h1>
        <p>Little gifts, big happiness and beautiful memories.</p>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((item, index) => (
          <div className="gallery-card" key={index}>

            <img src={item.image} alt={item.title} />

            <div className="gallery-overlay">
              <h3>{item.title}</h3>
              <span>Made With Love ♡</span>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Gallery;
