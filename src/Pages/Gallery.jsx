
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Gallery.css";

const galleryImages = [
  {
    id: 1,
    title: "Chocolate Gift Hamper",
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600"
  },
  {
    id: 2,
    title: "Beautiful Teddy Bear",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=600"
  },
  {
    id: 3,
    title: "Birthday Gift Box",
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600"
  },
  {
    id: 4,
    title: "Flower Bouquet",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600"
  },
  {
    id: 5,
    title: "Special Love Gift",
    image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=600"
  },
  {
    id: 6,
    title: "Beautiful Perfume",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600"
  },
  {
    id: 7,
    title: "Gift Basket",
    image: "https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=600"
  },
  {
    id: 8,
    title: "Luxury Watch",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    id: 9,
    title: "Heart Cushion",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600"
  },
  {
    id: 10,
    title: "Photo Frame",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600"
  },
  {
    id: 11,
    title: "Beautiful Plants",
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=600"
  },
  {
    id: 12,
    title: "Cute Coffee Mug",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600"
  },
  {
    id: 13,
    title: "Jewellery Collection",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600"
  },
  {
    id: 14,
    title: "Birthday Cake",
    image: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=600"
  },
  {
    id: 15,
    title: "Decorative Candles",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600"
  },
  {
    id: 16,
    title: "Sweet Chocolates",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=600"
  },
  {
    id: 17,
    title: "Mini Plant Gift",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600"
  },
  {
    id: 18,
    title: "Premium Gift Box",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600"
  },
  {
    id: 19,
    title: "Cute Soft Toy",
    image: "https://images.unsplash.com/photo-1562040506-a9b32cb51b94?w=600"
  },
  {
    id: 20,
    title: "Special Gift Hamper",
    image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=600"
  }
];

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="gallery-page">

      <div className="container py-5">

        <div className="gallery-heading text-center mb-5">
          <h1>Our Beautiful Gallery ♡</h1>
          <p>Beautiful gifts for your special moments!</p>
        </div>

        <div className="row g-4">

          {galleryImages.map((item) => (

            <div className="col-lg-3 col-md-4 col-sm-6"
              key={item.id}>

              <div className="gallery-card">

                <img
                  src={item.image}
                  alt={item.title}
                  onClick={() => setSelectedImage(item)}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/600x450?text=Gift+Gallery";
                  }}
                />

                <div className="gallery-overlay">
                  <h5>{item.title}</h5>
                  <button
                    onClick={() => setSelectedImage(item)}
                    className="btn btn-light btn-sm"
                  >
                    View Image ♡
                  </button>
                </div>

              </div>

            </div>

          ))}

        </div>

        {selectedImage && (
          <div
            className="gallery-modal"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedImage(null)}
            >
              &times;
            </button>

            <div className="modal-content-box"
              onClick={(e) => e.stopPropagation()}>

              <img
                src={selectedImage.image}
                alt={selectedImage.title}
              />

              <h4>{selectedImage.title}</h4>

            </div>
          </div>
        )}

        <div className="text-center mt-5">
          <button
            className="btn gallery-btn"
            onClick={() => navigate("/products")}
          >
            Explore Our Products ♡
          </button>
        </div>

      </div>
    </div>
  );
}

export default Gallery;
