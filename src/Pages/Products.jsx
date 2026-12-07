
import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Products.css";

const products = [
  {
    id: 1,
    name: "Chocolate Gift Hamper",
    price: 599,
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=500"
  },
  {
    id: 2,
    name: "Cute Teddy Bear",
    price: 799,
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=500"
  },
  {
    id: 3,
    name: "Birthday Gift Box",
    price: 999,
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=500"
  },
  {
    id: 4,
    name: "Rose Flower Bouquet",
    price: 699,
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500"
  },
  {
    id: 5,
    name: "Love Gift Box",
    price: 899,
    image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=500"
  },
  {
    id: 6,
    name: "Beautiful Perfume",
    price: 1199,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500"
  },
  {
    id: 7,
    name: "Gift Basket",
    price: 749,
    image: "https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=500"
  },
  {
    id: 8,
    name: "Luxury Watch",
    price: 1499,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 9,
    name: "Heart Cushion",
    price: 499,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500"
  },
  {
    id: 10,
    name: "Photo Frame",
    price: 399,
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500"
  },
  {
    id: 11,
    name: "Artificial Flower Pot",
    price: 549,
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500"
  },
  {
    id: 12,
    name: "Cute Gift Mug",
    price: 299,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500"
  },
  {
    id: 13,
    name: "Jewellery Gift Box",
    price: 899,
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=500"
  },
  {
    id: 14,
    name: "Birthday Surprise",
    price: 1099,
    image: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=500"
  },
  {
    id: 15,
    name: "Decorative Candle",
    price: 349,
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500"
  },
  {
    id: 16,
    name: "Sweet Chocolate Box",
    price: 649,
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=500"
  },
  {
    id: 17,
    name: "Mini Plant Gift",
    price: 399,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500"
  },
  {
    id: 18,
    name: "Premium Gift Box",
    price: 1299,
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500"
  },
  {
    id: 19,
    name: "Soft Toy Gift",
    price: 699,
    image: "https://images.unsplash.com/photo-1562040506-a9b32cb51b94?w=500"
  },
  {
    id: 20,
    name: "Special Love Hamper",
    price: 1599,
    image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=500"
  }
];

function Products() {

  const navigate = useNavigate();

  const handleBuyNow = (product) => {
    navigate("/contact", {
      state: { product }
    });
  };

  return (
    <div className="products-page">

      <div className="container py-5">

        <div className="text-center mb-5">
          <h1 className="products-title">
            Our Gift Collection ♡
          </h1>

          <p className="text-muted">
            Find the Perfect Gift for Your Loved Ones!
          </p>
        </div>

        <div className="row g-4">

          {products.map((product) => (

            <div
              className="col-lg-3 col-md-4 col-sm-6"
              key={product.id}
            >

              <div className="card product-card h-100">

                <img
                  src={product.image}
                  className="card-img-top product-image"
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/500x400?text=Gift+Product";
                  }}
                />

                <div className="card-body text-center">

                  <h5 className="card-title">
                    {product.name}
                  </h5>

                  <h5 className="product-price">
                    ₹{product.price}
                  </h5>

                  <button
                    className="btn buy-btn w-100"
                    onClick={() => handleBuyNow(product)}
                  >
                    Buy Now ♡
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>
      </div>
    </div>
  );
}

export default Products;
