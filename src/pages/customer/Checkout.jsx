
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../services/api";

const Checkout = () => {
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [useNewAddress, setUseNewAddress] = useState(false);

  const [address, setAddress] = useState({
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

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCheckoutData = async () => {
      try {
        const [cartResponse, addressResponse] = await Promise.all([
          api.get("/cart"),
          api.get("/addresses"),
        ]);

        setCart(cartResponse.data.data);

        const savedAddresses = addressResponse.data.data || [];
        setAddresses(savedAddresses);

        if (savedAddresses.length > 0) {
          const defaultAddress = savedAddresses.find(
            (item) => item.defaultAddress,
          );

          setSelectedAddressId(
            String(defaultAddress?.id || savedAddresses[0].id),
          );
        } else {
          setUseNewAddress(true);
        }
      } catch (error) {
        console.error("Checkout error:", error);
        setError("Unable to load checkout details.");
      } finally {
        setLoading(false);
      }
    };

    fetchCheckoutData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setAddress({
      ...address,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    try {
      setPlacingOrder(true);

      const orderRequest = {
        paymentMethod: "COD",
      };

      if (useNewAddress) {
        orderRequest.newAddress = address;
      } else {
        orderRequest.shippingAddressId = Number(selectedAddressId);
      }

      await api.post("/orders", orderRequest);

      toast.success("Order placed successfully!");
      navigate("/orders");
    } catch (error) {
      console.error("Place order error:", error);

      toast.error(
        error.response?.data?.message ||
        "Unable to place order. Please try again.",
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return <p>Loading checkout...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <form onSubmit={handlePlaceOrder}>
        <div className="checkout-container">
          <div className="shipping-details">
            <h2>Shipping Address</h2>

            {addresses.length > 0 && (
              <div className="saved-addresses">
                <h3>Select Saved Address</h3>

                {addresses.map((item) => (
                  <label key={item.id} className="saved-address-option">
                    <input
                      type="radio"
                      name="shippingAddress"
                      value={item.id}
                      checked={
                        !useNewAddress && selectedAddressId === String(item.id)
                      }
                      onChange={() => {
                        setSelectedAddressId(String(item.id));
                        setUseNewAddress(false);
                      }}
                    />

                    <div>
                      <strong>{item.fullName}</strong>
                      {item.defaultAddress && <span> (Default)</span>}
                      <p>{item.addressLine1}</p>
                      {item.addressLine2 && <p>{item.addressLine2}</p>}
                      <p>
                        {item.city}, {item.state} - {item.postalCode}
                      </p>
                      <p>{item.country}</p>
                      <p>Phone: {item.phone}</p>
                    </div>
                  </label>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setUseNewAddress(!useNewAddress)}
            >
              {useNewAddress ? "Use Saved Address" : "+ Add New Address"}
            </button>

            {useNewAddress && (
              <div className="new-address-form">
                <h3>New Shipping Address</h3>

                <input
                  name="fullName"
                  placeholder="Full Name"
                  value={address.fullName}
                  onChange={handleChange}
                  required
                />

                <input
                  name="phone"
                  placeholder="Phone Number"
                  value={address.phone}
                  onChange={handleChange}
                  required
                />

                <input
                  name="addressLine1"
                  placeholder="Address Line 1"
                  value={address.addressLine1}
                  onChange={handleChange}
                  required
                />

                <input
                  name="addressLine2"
                  placeholder="Address Line 2 (Optional)"
                  value={address.addressLine2}
                  onChange={handleChange}
                />

                <input
                  name="city"
                  placeholder="City"
                  value={address.city}
                  onChange={handleChange}
                  required
                />

                <input
                  name="state"
                  placeholder="State"
                  value={address.state}
                  onChange={handleChange}
                  required
                />

                <input
                  name="postalCode"
                  placeholder="Pincode"
                  value={address.postalCode}
                  onChange={handleChange}
                  required
                />

                <label>
                  <input
                    type="checkbox"
                    name="defaultAddress"
                    checked={address.defaultAddress}
                    onChange={handleChange}
                  />
                  Save as default address
                </label>
              </div>
            )}

            <h2>Payment Method</h2>
            <p>Cash on Delivery</p>
          </div>

          <div className="checkout-summary">
            <h2>Order Summary</h2>

            <p>Total Items: {cart?.totalItems}</p>
            <p>Subtotal: ₹{cart?.totalAmount}</p>
            <p>Shipping: Free</p>

            <h3>Total: ₹{cart?.totalAmount}</h3>

            <button
              type="submit"
              className="checkout-btn"
              disabled={
                placingOrder ||
                !cart?.items?.length ||
                (!useNewAddress && !selectedAddressId)
              }
            >
              {placingOrder ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
