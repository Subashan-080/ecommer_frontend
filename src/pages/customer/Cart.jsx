
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../services/api";

const Cart = () => {
  let navigate = useNavigate();

  let [cart, setCart] = useState(null);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState("");

  let fetchCart = async () => {
    try {
      let response = await api.get("/cart");
      setCart(response.data.data);
    } catch (error) {
      console.error("Cart error:", error);
      setError("Unable to load cart.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const removeItem = async (cartItemId) => {
    try {
      const response = await api.delete(`/cart/items/${cartItemId}`);

      setCart(response.data.data);
      toast.success("Product removed from cart!");
    } catch (error) {
      console.error("Remove item error:", error);
      toast.error("Unable to remove product.");
    }
  };

  const updateQuantity = async (cartItemId, quantity) => {
    if (quantity < 1) {
      return;
    }

    try {
      const response = await api.put(`/cart/items/${cartItemId}`, null, {
        params: { quantity },
      });

      setCart(response.data.data);
    } catch (error) {
      console.error("Quantity update error:", error);
      toast.error("Unable to update quantity.");
    }
  };

  if (loading) {
    return <p>Loading cart...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cart.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cart.items.map((item) => (
              <div className="cart-item" key={item.cartItemId}>
                <img
                  src={
                    item.thumbnailUrl ||
                    "https://placehold.co/150x150?text=Product"
                  }
                  alt={item.productName}
                />

                <div className="cart-item-info">
                  <h3>{item.productName}</h3>

                  <p className="price">₹{item.unitPrice}</p>

                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        updateQuantity(item.cartItemId, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item.cartItemId, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>

                  <p>Subtotal: ₹{item.subTotal}</p>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.cartItemId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <p>Total Items: {cart.totalItems}</p>

            <h3>Total: ₹{cart.totalAmount}</h3>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
