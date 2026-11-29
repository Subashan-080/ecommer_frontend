
import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../../services/api";

const Products = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categoryId = searchParams.get("categoryId") || "";
  const keyword = searchParams.get("keyword") || "";

  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get("/categories/active");
        setCategories(response.data);
      } catch (error) {
        console.error("Category error:", error);
      }
    };

    fetchCategories();
  }, []);

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const params = {
          page: 0,
          size: 12,
          sortBy: sortBy,
        };

        if (categoryId) {
          params.categoryId = categoryId;
        }

        if (keyword) {
          params.keyword = keyword;
        }

        if (priceRange === "under1000") {
          params.maxprice = 1000;
        } else if (priceRange === "1000to5000") {
          params.minprice = 1000;
          params.maxprice = 5000;
        } else if (priceRange === "above5000") {
          params.minprice = 5000;
        }

        const response = await api.get("/products", { params });

        setProducts(response.data.data.content || []);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId, keyword, priceRange, sortBy]);

  // Category Filter
  const handleCategoryChange = (id) => {
    const newParams = new URLSearchParams(searchParams);

    newParams.delete("keyword");
    newParams.delete("categoryId");

    if (id) {
      newParams.set("categoryId", id);
    }

    setSearchParams(newParams);
  };

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Products</h1>
        <p>Explore our collection of products</p>
      </div>

      <div className="products-content">
        {/* FILTER SECTION */}
        <aside className="filter-section">
          <h3>Categories</h3>

          <p
            className="filter-option"
            onClick={() => handleCategoryChange("")}
          >
            All Products
          </p>

          {categories.map((category) => (
            <p
              className="filter-option"
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
            >
              {category.name}
            </p>
          ))}

          <h3>Price Filter</h3>

          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
          >
            <option value="all">All Prices</option>
            <option value="under1000">Under ₹1,000</option>
            <option value="1000to5000">₹1,000 - ₹5,000</option>
            <option value="above5000">Above ₹5,000</option>
          </select>
        </aside>

        {/* PRODUCTS SECTION */}
        <section className="products-list">
          <div className="products-toolbar">
            <h2>
              {keyword
                ? `Search Results: ${keyword}`
                : categoryId
                  ? categories.find(
                    (category) => String(category.id) === categoryId
                  )?.name || "Filtered Products"
                  : "All Products"}
            </h2>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name_asc">Name: A to Z</option>
              <option value="name_desc">Name: Z to A</option>
            </select>
          </div>

          {loading && <p>Loading products...</p>}

          {error && <p>{error}</p>}

          {!loading && !error && products.length === 0 && (
            <p>No products available.</p>
          )}

          {!loading && !error && products.length > 0 && (
            <div className="products-grid">
              {products.map((product) => (
                <div className="product-card" key={product.id}>
                  <img
                    src={
                      product.thumbnailUrl ||
                      "https://placehold.co/300x220?text=No+Image"
                    }
                    alt={product.name}
                  />

                  <h3>{product.name}</h3>

                  <p className="price">₹{product.price}</p>

                  <button
                    className="product-btn"
                    onClick={() => navigate(`/products/${product.id}`)}
                  >
                    View Product
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Products;
