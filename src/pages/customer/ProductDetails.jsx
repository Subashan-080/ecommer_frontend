
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../services/api";

const ProductDetails = () => {
  let { id } = useParams();
  let mynavigate = useNavigate();
  let [product, setProduct] = useState(null);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState("");
  let [adding, setAdding] = useState(false);
  let [addingWishlist, setAddingWishlist] = useState(false);

  useEffect(() => {
    let fetchProduct = async () => {
      try {
        let response = await api.get(`/products/${id}`);
        setProduct(response.data.data);
      } catch (error) {
        console.error("Error fetching product:", error);
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      setAdding(true);

      await api.post("/cart/add", null, {
        params: {
          productId: id,
          quantity: 1,
        },
      });

      toast.success("Product added to cart successfully!");

      mynavigate("/cart");
    } catch (error) {
      console.error("Add to cart error:", error);

      toast.error(
        error.response?.data?.message || "Unable to add product to cart"
      );
    } finally {
      setAdding(false);
    }
  };

  const handleAddToWishlist = async () => {
    try {
      setAddingWishlist(true);

      await api.post(`/wishlist/${id}`);

      toast.success("Product added to wishlist successfully!");
    } catch (error) {
      console.error("Wishlist error:", error);

      toast.error(
        error.response?.data?.message || "Unable to add product to wishlist"
      );
    } finally {
      setAddingWishlist(false);
    }
  };

  if (loading) {
    return <p>Loading product details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <div className="product-details">
      <div className="product-details-image">
        <img
          src={
            product.thumbnailUrl || "https://placehold.co/500x400?text=Product"
          }
          alt={product.name}
        />
      </div>

      <div className="product-details-info">
        <h1>{product.name}</h1>

        <p className="details-price">₹{product.price}</p>

        <p className="details-description">{product.description}</p>

        <p>Product ID: {product.id}</p>
        <p>Category: {product.categoryName}</p>
        <p>Brand: {product.brandName}</p>

        <p className="stock-status">
          {product.stockQuantity > 0 ? "In Stock" : "Out of Stock"}
        </p>

        <button
          className="add-cart-btn"
          onClick={handleAddToCart}
          disabled={adding || product.stockQuantity <= 0}
        >
          {adding ? "Adding..." : "Add to Cart"}
        </button>

        <button
          className="wishlist-cart-btn"
          onClick={handleAddToWishlist}
          disabled={addingWishlist}
        >
          {addingWishlist ? "Adding..." : "❤️ Add to Wishlist"}
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
