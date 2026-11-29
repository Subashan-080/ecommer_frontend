import React, { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";

const ManageProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await api.get(
        "/products/my-products?page=0&size=100",
      );

      const data = response.data.data;
      setProducts(data.content || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/products/${productId}`);

      toast.success("Product deleted successfully");

      setProducts((prev) => prev.filter((product) => product.id !== productId));
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error(error.response?.data?.message || "Failed to delete product");
    }
  };

  if (loading) {
    return <div className="seller-page">Loading products...</div>;
  }

  return (
    <div className="seller-page">
      <div className="seller-page-header">
        <div>
          <h2>Manage Products</h2>
          <p>View and manage your store products.</p>
        </div>

        <span>Total Products: {products.length}</span>
      </div>

      {products.length === 0 ? (
        <div className="seller-empty-state">
          <h3>No products found</h3>
          <p>You haven't added any products yet.</p>
        </div>
      ) : (
        <div className="seller-table-wrapper">
          <table className="seller-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="seller-product-info">
                      {product.thumbnailUrl && (
                        <img src={product.thumbnailUrl} alt={product.name} />
                      )}
                      <span>{product.name}</span>
                    </div>
                  </td>

                  <td>₹{product.price}</td>

                  <td>
                    {product.stockQuantity ??
                      product.inventory?.quantity ??
                      "-"}
                  </td>

                  <td>{product.category?.name || "-"}</td>

                  <td>
                    <button
                      className="seller-delete-btn"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageProduct;
