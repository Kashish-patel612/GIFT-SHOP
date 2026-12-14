<<<<<<< HEAD
=======

>>>>>>> efb5b1f56c3d4520c4caedfcc8150b40694dea35
import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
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
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20230516_072901-1.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20240123_221347-1-918x1024.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20250210_060611-1-768x1024.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20251003_111956-1-768x1024.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20251105_200744-1-768x1024.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20251122_173208-1.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20251204_194309-1-768x1024.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20250210_153859-1-768x1024.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20250414_065213-1-768x1024.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20251022_225414-1-768x1024.webp"
  ],

  Chocolate: [
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20251002_192452-1.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20251006_163347-1-768x1024.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20251101_232827-1-768x1024.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20251120_110744-1-768x1024.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20251205_095546-1-768x1024.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20251212_174947-1.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20251217_231309-1-768x1024.webp",
    "https://chocomagic.in/wp-content/uploads/2026/03/IMG_20260101_120605-1-768x1024.webp",
    "https://chocomagic.in/wp-content/uploads/2026/11/luxury-birthday-surprise-box-open-768x1024.jpg",
    "https://chocomagic.in/wp-content/uploads/2026/01/IMG_20250514_054906-1-768x1024.webp"
  ],

  Flowers: [
    "https://bloomsinribbon.com/_next/image?q=75&url=%2Fimages%2Fcollections%2Fbirthday-joy.webp&w=1920",
    "https://asset.bloomnation.com/c_pad%2Cd_vendor%3Aglobal%3Acatalog%3Aproduct%3Aimage.png%2Cf_auto%2Cfl_preserve_transparency%2Cq_auto/v1753383253/vendor/10646/catalog/product/2/0/20250724115410_file_68821ee257b1c",
    "https://asset.bloomnation.com/c_fill%2Cd_vendor%3Aglobal%3Acatalog%3Aproduct%3Aimage.png%2Cf_auto%2Cfl_preserve_transparency%2Ch_2000%2Cq_auto%2Cw_2000/v1772711430/vendor/6784/catalog/product/2/0/20250709182404_file_686eb3c4500af",
    "https://cennetcicek.com/assets/karisik-buketler-banner-DMNG4pik.jpg",
    "https://unsplash.com/photos/0IsBu45B3T8/download?force=true",
    "https://images.myglobalflowers.com/d2841ad2-5eec-40a2-6f8b-bb52bd045300/large",
    "https://unsplash.com/photos/s3AFTBZ3cnc/download?force=true",
    "https://asset.bloomnation.com/c_pad%2Cd_vendor%3Aglobal%3Acatalog%3Aproduct%3Aimage.png%2Cf_auto%2Cfl_preserve_transparency%2Cq_auto/v1605432384/vendor/7040/catalog/product/2/0/20200304071221_file_5e5ffd952a9e3_5e5ffe3625522.png",
    "https://unsplash.com/photos/s3AFTBZ3cnc/download?force=true",
    "https://unsplash.com/photos/0tSdTCEadTE/download?force=true"
  ],

  "Teddy Bear": [
    "https://emilypatterns.com/cdn/shop/files/1420_0.jpg?v=1753983700",
    "https://i.etsystatic.com/48041677/r/il/ed1628/6261807195/il_1080xN.6261807195_peux.jpg",
    "https://cdn11.bigcommerce.com/s-tgrcca6nho/images/stencil/1280w/products/68390/144713/Crochet-Flower-Gift-Basket-With-White-Teddy-Heart-Balloon-SK-1497_144712__66397.1765451358.jpg",
    "https://i.etsystatic.com/19902998/r/il/87d8fc/6723186211/il_1080xN.6723186211_28fz.jpg",
    "https://i.etsystatic.com/63971867/r/il/02adce/7681442268/il_fullxfull.7681442268_g7xt.jpg",
    "https://i.etsystatic.com/65294015/r/il/4d1d51/7918933060/il_794xN.7918933060_871w.jpg",
    "https://images-static.nykaa.com/media/catalog/product/a/d/ad8d504VD1148_5.jpg?tr=w-500",
    "https://cdn11.bigcommerce.com/s-tgrcca6nho/images/stencil/1280w/products/68390/144713/Crochet-Flower-Gift-Basket-With-White-Teddy-Heart-Balloon-SK-1497_144712__66397.1765451358.jpg",
    "https://www.craftingpattern.com/cdn/shop/files/3_9d2b9225-9e73-4506-b41b-870fae8d85d9.png?v=1768661114&width=1445",
    "https://i.etsystatic.com/65294015/r/il/4d1d51/7918933060/il_794xN.7918933060_871w.jpg"
  ],

  Personalized: [
    "https://i.etsystatic.com/22105013/r/il/282d4c/3422625970/il_fullxfull.3422625970_e5do.jpg",
    "https://i.etsystatic.com/24295433/r/il/df5e05/3521711964/il_fullxfull.3521711964_p2xl.jpg",
    "https://i.etsystatic.com/61976532/r/il/937a2a/7966638955/il_794xN.7966638955_e2be.jpg",
    "https://heart2heartgifts.in/wp-content/uploads/2023/04/WhatsApp-Image-2023-04-12-at-1.57.57-PM-3-1.webp",
    "https://mossandtwine.com/img/image2_birthday-box-for-boyfriend-ideas_handwritten-love-notes.jpg",
    "https://cdn11.bigcommerce.com/s-7f9rxjod7c/images/stencil/1280x1280/products/438046/1111870/GBOOKMAPLEPORT277__81967.1707925621.jpg?c=2&imbypass=on",
    "https://www.personalizationmall.com/cat_image/600/54951-157088-250519122356.jpg",
    "https://www.foreveraffection.com/cdn/shop/files/Exploding_Box-Black.jpg?v=1763388571",
    "https://cdn.notonthehighstreet.com/fs/c8/9b/f7b7-f2af-4291-9bbc-08fe56c59844/original_personalised-wedding-frame.jpg",
    "https://i.etsystatic.com/53772178/r/il/b015a0/6496630744/il_600x600.6496630744_hx1j.jpg"
  ],

  "Gift Hampers": [
    "https://bloomsandbeyond.shop/assets/home-studio-hamper.png",
    "https://cdn1.igp.com/f_auto%2Cq_auto%2Ct_pnopt20prodlp/products/p-sweet-birthday-celebration-basket-275799-m.jpg",
    "https://healthyhampers.com.au/cdn/shop/articles/Gift_Mum_a_Day_of_Healthy_Rejuvenation_with_Healthy_Mother_s_Day_Gifts.jpg?v=1775384392&width=2048",
    "https://confettigifts.in/cdn/shop/products/IMG_4954.jpg?v=1717745557&width=720",
    "https://i.etsystatic.com/48786431/r/il/028769/6172652691/il_570xN.6172652691_e5bm.jpg",
    "https://www.fnp.com/images/pr/l/v20240109125643/love-treasures-for-her-gift-box_6.jpg",
    "https://www.baskilicious.com/cdn/shop/files/gifts-2024-02-16T131637.536_1024x1024.png?v=1708075278",
    "https://www.eternalflowers.in/cdn/shop/files/StaySweetBirthdayGiftHamper01.jpg?v=1706609166",
    "https://www.lushflowerco.com.au/images/products/riwvspcqid.jpg",
    "https://www.celebrationbox.co.nz/cdn/shop/files/PamperHer_5800x.png?v=1762987452"
  ],

  "Handmade Decoration": [
    "https://beadsjoycrafts.com/cdn/shop/files/multicolor-paper-lampshade-loktapaper_a82f364e-d57d-4325-b3a0-82ffdaa8fb6e_512x512.png?v=1747515903",
    "https://lornaandlila.com.au/cdn/shop/products/image_83b2ff0a-6b5c-4c96-8c97-5cc0808c2186_2400x2400.jpg?v=1635131792",
    "https://i.etsystatic.com/22438978/c/2250/2250/0/230/il/22dc27/3181165547/il_800x800.3181165547_40a2.jpg",
    "https://i.pinimg.com/736x/2f/fd/65/2ffd652101af814b851f3a214604e574.jpg",
    "https://i0.wp.com/auburnartisan.com/wp-content/uploads/2019/09/acs_2405.jpg?fit=1200%2C810&ssl=1&w=640",
    "https://i.etsystatic.com/51185024/r/il/92c3b2/6636964893/il_fullxfull.6636964893_tnff.jpg",
    "https://img.indiahandmade.com/catalog/product/cache/dee0bc41489afb86ae85561eae1bc64e/f/r/freepik__assistant__29161.png",
    "https://i.etsystatic.com/12438065/r/il/c98e27/3824213017/il_570xN.3824213017_6419.jpg",
    "https://www.brooklyncraftcompany.com/cdn/shop/products/niroma3.jpg?v=1528232334&width=1024",
    "https://www.zwende.com/cdn/shop/files/Personalized-Handmade-Quilling-Floral-Theme-Framed-Name-Plate-3.jpg?v=1739535767&width=1080"
  ]
};

function Products() {
  const [searchParams] = useSearchParams();

  const [selected, setSelected] = useState("All");
  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [dbProducts, setDbProducts] = useState([]);
  const [editProduct, setEditProduct] = useState(null);

  const { addToCart, addToWishlist, isInWishlist } = useShop();

  // HEADER SEARCH UPDATE
  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  // FETCH DATABASE PRODUCTS
  useEffect(() => {
    fetch("http://localhost/rk-gift-shop-backend/get_products.php")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then((result) => {
        if (result.status === "success") {
          const formatted = (result.products || [])
            .filter((item) => item && item.id && item.product_name)
            .map((item) => ({
              id: `db-${item.id}`,
              databaseId: item.id,
              name: item.product_name,
              price: Number(item.price),
              category: item.category,
              image: item.image || ""
            }));

          setDbProducts(formatted);
        }
      })
      .catch((error) => {
        console.error("Backend Error:", error);
      });
  }, []);

  // DELETE PRODUCT
  const handleDelete = async (product) => {
    if (!product.databaseId) return;

    if (!window.confirm(`Delete ${product.name}?`)) return;

    try {
      const response = await fetch(
        "http://localhost/rk-gift-shop-backend/delete_product.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            id: product.databaseId
          })
        }
      );

      const result = await response.json();

      if (result.status === "success") {
        setDbProducts((prev) =>
          prev.filter(
            (item) => item.databaseId !== product.databaseId
          )
        );

        alert("Product deleted successfully!");
      } else {
        alert(result.message || "Delete failed!");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  // UPDATE PRODUCT
  const handleUpdate = async () => {
    if (!editProduct) return;

    if (!editProduct.name.trim() || Number(editProduct.price) <= 0) {
      alert("Please enter valid product name and price.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost/rk-gift-shop-backend/update_product.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            id: editProduct.databaseId,
            product_name: editProduct.name,
            price: Number(editProduct.price),
            category: editProduct.category,
            image: editProduct.image
          })
        }
      );

      const result = await response.json();

      if (result.status === "success") {
        setDbProducts((prev) =>
          prev.map((item) =>
            item.databaseId === editProduct.databaseId
              ? {
                  ...editProduct,
                  price: Number(editProduct.price)
                }
              : item
          )
        );

        setEditProduct(null);
        alert("Product updated successfully!");
      } else {
        alert(result.message || "Update failed!");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  // CREATE STATIC PRODUCTS
  const staticProducts = Object.entries(data).flatMap(
    ([category, items]) =>
      items.map((item, index) => ({
        id: `${category}-${index}`,
        name: item[0],
        price: item[1],
        category,
        image: imageCollections[category]?.[index] || ""
      }))
  );

  // COMBINE DATABASE AND STATIC PRODUCTS
  const allProducts = [
    ...staticProducts.filter(
      (product) =>
        !dbProducts.some(
          (db) =>
            db.name.toLowerCase() === product.name.toLowerCase()
        )
    ),
    ...dbProducts
  ];

  // SEARCH AND CATEGORY FILTER
  const filtered = allProducts.filter((product) => {
    const categoryMatch =
      selected === "All" || product.category === selected;

    const searchMatch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      (product.category || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });

  return (
    <div className="products-page">

      {/* PAGE HEADING */}
      <div className="products-heading">
        <h1>Our Handmade Products</h1>
        <p>Beautiful Gifts Made With Love ❤️</p>
      </div>

      <div className="container">

        {/* PRODUCT SEARCH */}
        <div className="product-search">
          <input
            type="text"
            placeholder="Search gifts, chocolates, teddy bears..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <span>🔍</span>
        </div>

        {/* CATEGORY BUTTONS */}
        <div className="category-buttons">

          <button
            className={
              selected === "All"
                ? "category-btn active"
                : "category-btn"
            }
            onClick={() => setSelected("All")}
          >
            All Products
          </button>

          {categories.map((category) => (
            <button
              key={category}
              className={
                selected === category
                  ? "category-btn active"
                  : "category-btn"
              }
              onClick={() => setSelected(category)}
            >
              {category}
            </button>
          ))}

        </div>

        {/* PRODUCT COUNT */}
        <p className="product-count">
          Showing {filtered.length} Products
        </p>

        {/* PRODUCT CARDS */}
        <div className="row g-4">

          {filtered.length > 0 ? (

            filtered.map((product) => (

              <div
                className="col-lg-3 col-md-4 col-sm-6"
                key={product.id}
              >

                <div className="product-card">

                  {/* PRODUCT IMAGE */}
                  <div className="product-img-box">

                    <img
                      src={
                        product.image ||
                        "https://placehold.co/600x700?text=Gift+Image"
                      }
                      alt={product.name}
                      className="product-img"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "https://placehold.co/600x700?text=Gift+Image";
                      }}
                    />

                    {/* WISHLIST BUTTON */}
                    <button
                      className={
                        isInWishlist(product.id)
                          ? "product-heart active"
                          : "product-heart"
                      }
                      onClick={() => addToWishlist(product)}
                      title="Add to Wishlist"
                    >
                      {isInWishlist(product.id) ? "♥" : "♡"}
                    </button>

                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="product-info">

                    <span className="product-category">
                      {product.category}
                    </span>

                    <h5>{product.name}</h5>

                    <h4>₹{product.price}</h4>

                    {/* ADD TO CART */}
                    <button
                      className="buy-btn"
                      onClick={() => addToCart(product)}
                    >
                      🛒 Add to Cart
                    </button>

                    {/* EDIT AND DELETE DATABASE PRODUCTS */}
                    {product.databaseId && (
                      <>
                        <button
                          className="edit-btn"
                          onClick={() =>
                            setEditProduct({ ...product })
                          }
                        >
                          Edit Product
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(product)}
                        >
                          Delete Product
                        </button>
                      </>
                    )}

                    {/* EDIT FORM */}
                    {editProduct &&
                      product.databaseId ===
                        editProduct.databaseId && (

                        <div className="edit-form">

                          <h5>Edit Product</h5>

                          <input
                            type="text"
                            placeholder="Product Name"
                            value={editProduct.name}
                            onChange={(e) =>
                              setEditProduct({
                                ...editProduct,
                                name: e.target.value
                              })
                            }
                          />

                          <input
                            type="number"
                            placeholder="Price"
                            value={editProduct.price}
                            onChange={(e) =>
                              setEditProduct({
                                ...editProduct,
                                price: e.target.value
                              })
                            }
                          />

                          <select
                            value={editProduct.category || ""}
                            onChange={(e) =>
                              setEditProduct({
                                ...editProduct,
                                category: e.target.value
                              })
                            }
                          >
                            {categories.map((category) => (
                              <option
                                key={category}
                                value={category}
                              >
                                {category}
                              </option>
                            ))}
                          </select>

                          <input
                            type="text"
                            placeholder="Image URL"
                            value={editProduct.image || ""}
                            onChange={(e) =>
                              setEditProduct({
                                ...editProduct,
                                image: e.target.value
                              })
                            }
                          />

                          <button onClick={handleUpdate}>
                            Update Product
                          </button>

                          <button
                            onClick={() => setEditProduct(null)}
                          >
                            Cancel
                          </button>

                        </div>
                      )}

                  </div>

                </div>

              </div>

            ))

          ) : (

            <div className="no-products">

              <h3>No Products Found!</h3>

              <p>
                Try searching with another product name.
              </p>

              <button
                className="category-btn"
                onClick={() => {
                  setSearch("");
                  setSelected("All");
                }}
              >
                Show All Products
              </button>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Products;