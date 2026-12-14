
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
  const addToCart = (product) => {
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

    alert("Product added to Cart! ❤️");
  };

  // REMOVE FROM CART
  const removeFromCart = (id) => {
    setCart((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  // UPDATE CART QUANTITY
  const updateQuantity = (id, amount) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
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
