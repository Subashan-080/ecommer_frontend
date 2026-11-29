import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const Home = () => {
  const mynavigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/products", {
          params: {
            page: 0,
            size: 4,
            sortBy: "newest",
          },
        });

        setProducts(response.data.data.content || []);
      } catch (error) {
        console.error("Featured products error:", error);
        setError("Unable to load featured products.");
      } finally {
        setLoading(false);
      }
    };
    const fetchCategories = async () => {
      try {
        const response = await api.get("/categories/active");
        setCategories(response.data);
      } catch (error) {
        console.error("Categories error:", error);
      }
    };

    fetchProducts();
    fetchCategories();
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Your Next Favourite Product</h1>
          <p>
            Explore quality products at amazing prices. Shop smart, shop easy!
          </p>
          <button
            className="shop-button"
            onClick={() => mynavigate("/products")}
          >
            Shop Now
          </button>
        </div>
      </section>

      <section className="categories">
        <h2>Shop By Category</h2>
        <p className="category-subtitle">
          Explore our popular product categories
        </p>

        <div className="category-container">
          {categories.length === 0 ? (
            <p>No categories available.</p>
          ) : (
            categories.map((category) => (
              <div
                className="category-card"
                key={category.id}
                onClick={() =>
                  mynavigate(`/products?categoryId=${category.id}`)
                }
              >
                <h3>{category.name}</h3>
                <p>Explore {category.name} products</p>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="featured-products">
        <h2>Featured Products</h2>
        <p className="product-subtitle">Check out our latest products</p>

        {loading ? (
          <p>Loading featured products...</p>
        ) : error ? (
          <p>{error}</p>
        ) : products.length === 0 ? (
          <p>No products available.</p>
        ) : (
          <div className="product-container">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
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
                  className="product-btn"
                  onClick={() => mynavigate(`/products/${product.id}`)}
                >
                  View Product
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
