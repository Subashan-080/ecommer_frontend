import React, { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";

const Addresses = () => {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    defaultAddress: false,
  });

  const fetchAddresses = async () => {
    try {
      const response = await api.get("/addresses");
      setAddresses(response.data.data || []);
    } catch (error) {
      toast.error("Failed to fetch addresses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.put(`/addresses/${editingId}`, formData);
        toast.success("Address updated successfully!");
      } else {
        await api.post("/addresses", formData);
        toast.success("Address added successfully!");
      }

      setFormData({
        fullName: "",
        phone: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        postalCode: "",
        country: "India",
        defaultAddress: false,
      });

      setEditingId(null);
      setShowForm(false);
      fetchAddresses();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save address");
    }
  };

  const handleEdit = (address) => {
    setFormData({
      fullName: address.fullName || "",
      phone: address.phone || "",
      addressLine1: address.addressLine1 || "",
      addressLine2: address.addressLine2 || "",
      city: address.city || "",
      state: address.state || "",
      postalCode: address.postalCode || "",
      country: address.country || "India",
      defaultAddress: address.defaultAddress || false,
    });

    setEditingId(address.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this address?")) {
      return;
    }

    try {
      await api.delete(`/addresses/${id}`);
      toast.success("Address deleted successfully!");
      fetchAddresses();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete address");
    }
  };

  const handleSetDefault = async (id) => {
    try {
      await api.patch(`/addresses/${id}/default`);
      toast.success("Default address updated!");
      fetchAddresses();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to set default address",
      );
    }
  };

  if (loading) return <h2>Loading addresses...</h2>;

  return (
    <div className="addresses-page">
      <h1>My Addresses</h1>

      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? "Close Form" : "+ Add New Address"}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="address-form">
          <h2>{editingId ? "Edit Address" : "Add New Address"}</h2>
          <input
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            name="addressLine1"
            placeholder="Address Line 1"
            value={formData.addressLine1}
            onChange={handleChange}
            required
          />

          <input
            name="addressLine2"
            placeholder="Address Line 2 (Optional)"
            value={formData.addressLine2}
            onChange={handleChange}
          />

          <input
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            required
          />

          <input
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
            required
          />

          <input
            name="postalCode"
            placeholder="Postal Code"
            value={formData.postalCode}
            onChange={handleChange}
            required
          />

          <input
            name="country"
            value={formData.country}
            onChange={handleChange}
            required
          />

          <label>
            <input
              type="checkbox"
              name="defaultAddress"
              checked={formData.defaultAddress}
              onChange={handleChange}
            />
            Set as default address
          </label>

          <button type="submit">
            {editingId ? "Update Address" : "Save Address"}
          </button>
        </form>
      )}

      {addresses.length === 0 ? (
        <p>No saved addresses found.</p>
      ) : (
        addresses.map((address) => (
          <div key={address.id} className="address-card">
            <h3>{address.fullName}</h3>
            <p>{address.addressLine1}</p>
            <p>{address.addressLine2}</p>
            <p>
              {address.city}, {address.state} - {address.postalCode}
            </p>
            <p>{address.country}</p>
            <p>Phone: {address.phone}</p>

            {address.defaultAddress && <span>Default Address</span>}
            <button onClick={() => handleEdit(address)}>Edit</button>
            <button onClick={() => handleSetDefault(address.id)}>
              Set as Default
            </button>

            <button onClick={() => handleDelete(address.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
};

export default Addresses;
