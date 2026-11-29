import React, { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";

const Addproduct = () => {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    pricre: "",
    mrp: "",
    categoryId: "",
    brandId: "",
    thumbnailUrl: "",
    stockQuantity: "",
    imageUrls: [],
  });

  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const [categoryResponse, brandResponse] = await Promise.all([
          api.get("/categories"),
          api.get("/brands"),
        ]);

        setCategories(categoryResponse.data.filter((item) => item.active));
        setBrands(brandResponse.data.filter((item) => item.active));
      } catch (error) {
        console.error("Dropdown fetch error:", error);
        toast.error("Failed to load categories and brands");
      }
    };

    fetchDropdownData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.categoryId || !formData.brandId) {
      toast.error("Please select category and brand");
      return;
    }

    if (Number(formData.mrp) < Number(formData.pricre)) {
      toast.error("MRP cannot be less than selling price");
      return;
    }

    setLoading(true);

    try {
      const productData = {
        ...formData,
        pricre: Number(formData.pricre),
        mrp: formData.mrp ? Number(formData.mrp) : null,
        categoryId: Number(formData.categoryId),
        brandId: Number(formData.brandId),
        stockQuantity: Number(formData.stockQuantity),
        imageUrls: formData.thumbnailUrl ? [formData.thumbnailUrl] : [],
      };

      await api.post("/products", productData);

      toast.success("Product added successfully!");

      setFormData({
        name: "",
        description: "",
        pricre: "",
        mrp: "",
        categoryId: "",
        brandId: "",
        thumbnailUrl: "",
        stockQuantity: "",
        imageUrls: [],
      });
    } catch (error) {
      console.error("Add product error:", error);

      toast.error(error.response?.data?.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-page">
      <h1>Add New Product</h1>
      <p>Enter your product details below.</p>

      <form onSubmit={handleSubmit} className="add-product-form">
        <div>
          <label>Product Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name"
            required
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter product description"
          />
        </div>

        <div>
          <label>Selling Price</label>
          <input
            type="number"
            name="pricre"
            value={formData.pricre}
            onChange={handleChange}
            placeholder="Enter selling price"
            min="0.01"
            step="0.01"
            required
          />
        </div>

        <div>
          <label>MRP</label>
          <input
            type="number"
            name="mrp"
            value={formData.mrp}
            onChange={handleChange}
            placeholder="Enter MRP"
            min="0"
            step="0.01"
          />
        </div>

        <div>
          <label>Category</label>
          <select
            name="categoryId"
            value={formData.categoryId}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Brand</label>
          <select
            name="brandId"
            value={formData.brandId}
            onChange={handleChange}
            required
          >
            <option value="">Select Brand</option>

            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Stock Quantity</label>
          <input
            type="number"
            name="stockQuantity"
            value={formData.stockQuantity}
            onChange={handleChange}
            placeholder="Enter stock quantity"
            min="0"
            required
          />
        </div>

        <div>
          <label>Thumbnail Image URL</label>
          <input
            type="url"
            name="thumbnailUrl"
            value={formData.thumbnailUrl}
            onChange={handleChange}
            placeholder="Paste image URL"
          />
        </div>

        <button type="submit" disabled={loading} className="add-product-submit">
          {loading ? "Adding Product..." : "Add Product"}
        </button>
      </form>
    </div>
  );
};

export default Addproduct;
