
import React, { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";

const CategoryManagement = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        name: "",
        description: "",
        imageUrl: "",
        active: true,
    });

    const fetchCategories = async () => {
        try {
            const response = await api.get("/categories");
            setCategories(response.data);
        } catch (error) {
            console.error("Category loading error:", error);
            toast.error("Failed to load categories");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const resetForm = () => {
        setForm({
            name: "",
            description: "",
            imageUrl: "",
            active: true,
        });

        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.name.trim()) {
            toast.error("Category name is required");
            return;
        }

        try {
            setSaving(true);

            const categoryData = {
                name: form.name.trim(),
                description: form.description.trim(),
                imageUrl: form.imageUrl.trim(),
                active: form.active,
            };

            if (editingId) {
                await api.put(`/categories/${editingId}`, categoryData);
                toast.success("Category updated successfully");
            } else {
                await api.post("/categories", categoryData);
                toast.success("Category added successfully");
            }

            resetForm();
            fetchCategories();
        } catch (error) {
            console.error("Category save error:", error);
            toast.error(
                error.response?.data?.message || "Failed to save category"
            );
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (category) => {
        setEditingId(category.id);

        setForm({
            name: category.name || "",
            description: category.description || "",
            imageUrl: category.imageUrl || "",
            active: category.active ?? true,
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this category?")) {
            return;
        }

        try {
            await api.delete(`/categories/${id}`);

            toast.success("Category deleted successfully");
            fetchCategories();

            if (editingId === id) {
                resetForm();
            }
        } catch (error) {
            console.error("Category delete error:", error);
            toast.error(
                error.response?.data?.message || "Failed to delete category"
            );
        }
    };

    if (loading) {
        return <h2>Loading categories...</h2>;
    }

    return (
        <div className="category-management">
            <h1>Category Management</h1>
            <p>Add and manage your store categories.</p>

            <form onSubmit={handleSubmit} className="category-form">
                <h2>{editingId ? "Edit Category" : "Add New Category"}</h2>

                <div>
                    <label>Category Name</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter category name"
                        required
                    />
                </div>

                <div>
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Enter category description"
                    />
                </div>

                <div>
                    <label>Image URL</label>
                    <input
                        type="text"
                        name="imageUrl"
                        value={form.imageUrl}
                        onChange={handleChange}
                        placeholder="Enter image URL"
                    />
                </div>

                <div className="category-active">
                    <label>
                        <input
                            type="checkbox"
                            name="active"
                            checked={form.active}
                            onChange={handleChange}
                        />
                        Active
                    </label>
                </div>

                <button type="submit" disabled={saving}>
                    {saving
                        ? "Saving..."
                        : editingId
                            ? "Update Category"
                            : "Add Category"}
                </button>

                {editingId && (
                    <button type="button" onClick={resetForm}>
                        Cancel
                    </button>
                )}
            </form>

            <div className="category-list">
                <h2>All Categories ({categories.length})</h2>

                {categories.length === 0 ? (
                    <p>No categories found. Add your first category.</p>
                ) : (
                    <div className="category-table-wrapper">
                        <table className="category-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Image</th>
                                    <th>Name</th>
                                    <th>Description</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {categories.map((category) => (
                                    <tr key={category.id}>
                                        <td>{category.id}</td>

                                        <td>
                                            {category.imageUrl ? (
                                                <img
                                                    src={category.imageUrl}
                                                    alt={category.name}
                                                    className="category-image"
                                                />
                                            ) : (
                                                "No image"
                                            )}
                                        </td>

                                        <td>{category.name}</td>
                                        <td>{category.description || "-"}</td>

                                        <td>
                                            {category.active ? "Active" : "Inactive"}
                                        </td>

                                        <td>
                                            <button
                                                type="button"
                                                onClick={() => handleEdit(category)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleDelete(category.id)}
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
        </div>
    );
};

export default CategoryManagement;
