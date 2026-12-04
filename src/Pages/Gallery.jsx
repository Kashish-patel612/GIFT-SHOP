
import React from "react";

function Gallery() {
  const images = [
    "photo-1513201099705-a9746e1e201f",
    "photo-1549465220-1a8b9238cd48",
    "photo-1490750967868-88aa4486c946",
    "photo-1513883049090-d0b7439799bf",
    "photo-1548907040-4d42c5c7b0d5",
    "photo-1559454403-b8fb88521f11",
    "photo-1513364776144-60967b0f800f",
    "photo-1513519245088-0e12902e5a38"
  ];

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <span className="section-tag">OUR MEMORIES</span>
        <h1 className="section-title">Gift Gallery</h1>
        <p>A little collection of happiness and creativity.</p>
      </div>

      <div className="row g-4">
        {images.map((img, i) => (
          <div className="col-6 col-md-4 col-lg-3" key={i}>
            <div className="gallery-item">
              <img
                src={`https://images.unsplash.com/${img}?w=600`}
                alt={`Gift gallery ${i + 1}`}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
