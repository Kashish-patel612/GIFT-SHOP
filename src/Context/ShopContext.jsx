
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const ShopContext = createContext();

export const useShop = () => {
  return useContext(ShopContext);
};

export function ShopProvider({ children }) {

  // CART DATA
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("rkCart")) || [];
    } catch {
      return [];
    }
  });

  // WISHLIST DATA
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("rkWishlist")) || [];
    } catch {
      return [];
    }
  });

  // SAVE CART
  useEffect(() => {
    localStorage.setItem("rkCart", JSON.stringify(cart));
  }, [cart]);

  // SAVE WISHLIST
  useEffect(() => {
    localStorage.setItem("rkWishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // ADD TO CART
  
const addToCart = async (product) => {
  try {
    const response = await fetch(
      "http://localhost/rk-gift-shop-backend/add_to_cart.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          product_id: String(product.id),
          product_name: product.name,
          price: Number(product.price),
          image: product.image || "",
          quantity: 1
        })
      }
    );

    const result = await response.json();

    if (!response.ok || result.status !== "success") {
      alert(result.message || "Product database mein save nahi hua!");
      return;
    }

    setCart((previous) => {
      const existing = previous.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });

    alert("Product Cart aur Database dono mein add ho gaya! ❤️");

  } catch (error) {
    console.error("Cart API Error:", error);
    alert("Backend se connection nahi ho paya!");
  }
};


  // REMOVE FROM CART
    
const removeFromCart = async (id) => {
  try {
    const response = await fetch(
      "http://localhost/rk-gift-shop-backend/remove_from_cart.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          product_id: String(id)
        })
      }
    );

    const result = await response.json();

    if (!response.ok || result.status !== "success") {
      alert(result.message || "Product remove nahi hua!");
      return;
    }

    setCart((previous) =>
      previous.filter((item) => item.id !== id)
    );

    alert("Product Cart aur Database dono se remove ho gaya!");

  } catch (error) {
    console.error("Remove Cart Error:", error);
    alert("Backend connection error!");
  }
};


  // UPDATE CART QUANTITY
  
const updateQuantity = async (id, amount) => {
  const item = cart.find((p) => p.id === id);

  if (!item) return;

  const newQuantity = item.quantity + amount;

  if (newQuantity <= 0) {
    removeFromCart(id);
    return;
  }

  try {
    const response = await fetch(
      "http://localhost/rk-gift-shop-backend/update_cart_quantity.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          product_id: String(id),
          quantity: newQuantity
        })
      }
    );

    const result = await response.json();

    if (!response.ok || result.status !== "success") {
      alert(result.message || "Quantity update nahi hui!");
      return;
    }

    setCart((previous) =>
      previous.map((p) =>
        p.id === id ? { ...p, quantity: newQuantity } : p
      )
    );

  } catch (error) {
    console.error("Quantity Update Error:", error);
    alert("Backend connection error!");
  }
};


  // ADD TO WISHLIST
  const addToWishlist = (product) => {
    if (wishlist.some((item) => item.id === product.id)) {
      alert("Already added to Wishlist! ❤️");
      return;
    }

    setWishlist((previous) => [...previous, product]);
    alert("Added to Wishlist! ❤️");
  };

  // REMOVE FROM WISHLIST
  const removeFromWishlist = (id) => {
    setWishlist((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  // CHECK WISHLIST PRODUCT
  const isInWishlist = (id) => {
    return wishlist.some((item) => item.id === id);
  };

  // CART COUNT
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // WISHLIST COUNT
  const wishlistCount = wishlist.length;

  // CART TOTAL
  const cartTotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        wishlistCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        addToWishlist,
        removeFromWishlist,
        isInWishlist
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export default ShopContext;
