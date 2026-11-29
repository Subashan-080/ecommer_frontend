
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../services/api";

const Wishlist = () => {
  let mynavigate = useNavigate();

  let [products, setProducts] = useState([]);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState("");

  let fetchWishlist = async () => {
    try {
      const response = await api.get("/wishlist");
      setProducts(response.data.data.products);
    } catch (error) {
      console.error("Wishlist error:", error);
      setError("Unable to load wishlist.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const removeFromWishlist = async (productId) => {
    try {
      const response = await api.delete(`/wishlist/${productId}`);

      setProducts(response.data.data.products);
      toast.success("Product removed from wishlist!");
    } catch (error) {
      console.error("Remove wishlist error:", error);
      toast.error("Unable to remove product.");
    }
  };

  const addToCart = async (productId) => {
    try {
      await api.post("/cart/add", null, {
        params: {
          productId: productId,
          quantity: 1,
        },
      });

      toast.success("Product added to cart successfully!");
      mynavigate("/cart");
    } catch (error) {
      console.error("Add to cart error:", error);
      toast.error("Unable to add product to cart.");
    }
  };

  if (loading) {
    return <p>Loading wishlist...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="wishlist-page">
      <h1>My Wishlist</h1>

      {products.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <div className="wishlist-container">
          {products.map((product) => (
            <div className="wishlist-card" key={product.id}>
              <img
                src={
                  product.thumbnailUrl ||
                  "https://placehold.co/300x220?text=Product"
                }
                alt={product.name}
              />

              <h3>{product.name}</h3>

              <p className="price">₹{product.price}</p>

              <button
                className="wishlist-cart-btn"
                onClick={() => addToCart(product.id)}
              >
                Add to Cart
              </button>

              <button
                className="wishlist-remove-btn"
                onClick={() => removeFromWishlist(product.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
