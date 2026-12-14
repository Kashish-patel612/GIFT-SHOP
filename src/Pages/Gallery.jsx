
import React from "react";
import "./Gallery.css";
import { categories, data, imageCollections } from "./Products";

function Gallery() {
  return (
    <div className="gallery-container">
      <div className="gallery-heading">
        <h1>Our Gift Gallery</h1>
        <p>Beautiful gifts for every special occasion</p>
      </div>

      {categories.map((category) => (
        <div className="gallery-category" key={category}>
          <h2>{category}</h2>

          <div className="gallery-grid">
            {data[category]?.map((item, index) => {
              const image = imageCollections[category]?.[index];

              return (
                <div className="gallery-card" key={`${category}-${index}`}>
                  <div className="gallery-image-box">
                    <img
                      src={image}
                      alt={item[0]}
                      loading="lazy"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  </div>

                  <h5>{item[0]}</h5>
                  <p>₹{item[1]}</p>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Gallery;
