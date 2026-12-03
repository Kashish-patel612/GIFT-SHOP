
import React from "react";

function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=700",
    "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=700",
    "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700",
    "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=700",
    "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=700",
    "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=700"
  ];

  return (
    <section className="container py-5">
      <h1 className="text-center pink-text mb-5">
        Our Gift Gallery 📸
      </h1>

      <div className="row g-4">
        {images.map((image, index) => (
          <div className="col-md-4" key={index}>
            <img
              src={image}
              alt="Gift gallery"
              className="gallery-image"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
