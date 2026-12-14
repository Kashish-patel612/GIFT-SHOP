
import React from "react";
import { Link } from "react-router-dom";
import { useShop } from "../Context/ShopContext";
import "./cart.css";
function Cart() {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useShop();

  return (
    <div className="cart-page">
      <h1>My Shopping Cart 🛒</h1>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <h2>Your Cart is Empty!</h2>
          <p>Add some beautiful gifts to your cart.</p>
          <Link to="/products" className="cart-shop-btn">
            Shop Now
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>

                  <div className="cart-quantity">
                    <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>

                  <button
                    className="cart-remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <strong className="cart-item-total">
                  ₹{Number(item.price) * item.quantity}
                </strong>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <p>Total Items: {cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
            <h3>Total Amount: ₹{cartTotal}</h3>
            <button
              className="cart-checkout-btn"
              onClick={() => alert("Checkout will be connected after backend setup.")}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
