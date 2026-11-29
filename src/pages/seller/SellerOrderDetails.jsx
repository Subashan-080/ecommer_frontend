import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import toast from "react-hot-toast";

const SellerOrderDetails = () => {
  let { orderId } = useParams();
  let navigate = useNavigate()
  let [order, setOrder] = useState(null);
  let [loading, setLoading] = useState(true);
  let [updatingItem, setUpdatingItem] = useState(null);
  let [trackingNumbers, setTrackingNumbers] = useState({});

  const fetchOrder = async () => {
    try {
      const response = await api.get(`/orders/seller/${orderId}`);
      setOrder(response.data.data);
    } catch (error) {
      console.error(error);
      toast.error("Unable to fetch order details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const getNextStatus = (status) => {
    const transitions = {
      CONFIRMED: "PROCESSING",
      PROCESSING: "SHIPPED",
      SHIPPED: "OUT_FOR_DELIVERY",
      OUT_FOR_DELIVERY: "DELIVERED",
    };

    return transitions[status];
  };

  const updateStatus = async (item) => {
    const nextStatus = getNextStatus(item.status);

    if (!nextStatus) {
      toast.error("No further status update available");
      return;
    }

    const trackingNumber =
      trackingNumbers[item.itemId] ?? item.trackingNumber ?? "";

    if (nextStatus === "SHIPPED" && !trackingNumber.trim()) {
      toast.error("Enter tracking number before shipping");
      return;
    }

    try {
      setUpdatingItem(item.itemId);

      await api.patch(
        `/orders/seller/${orderId}/items/${item.itemId}/status`,
        {
          status: nextStatus,
          trackingNumber: trackingNumber.trim() || null,
        },
      );

      toast.success(`Order item updated to ${nextStatus}`);
      await fetchOrder();
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Failed to update order status",
      );
    } finally {
      setUpdatingItem(null);
    }
  };

  if (loading) {
    return <h2>Loading order details...</h2>;
  }

  if (!order) {
    return <h2>Order not found</h2>;
  }

  return (
    <div className="seller-order-details">
      <button onClick={() => navigate("/seller/orders")}>Back to Orders</button>

      <h1>Order #{order.orderId}</h1>

      <div className="order-info">
        <p>
          <strong>Order Date:</strong>{" "}
          {new Date(order.createdAt).toLocaleString()}
        </p>
        <p>
          <strong>Payment:</strong> {order.paymentMethod}
        </p>
        <p>
          <strong>Seller Subtotal:</strong> ₹{order.sellerSubtotal}
        </p>
        <p>
          <strong>Shipping Address:</strong> {order.shippingAddress}
        </p>
      </div>

      <h2>Order Items</h2>

      {order.items?.map((item) => {
        const nextStatus = getNextStatus(item.status);

        return (
          <div className="seller-order-item" key={item.itemId}>
            <h3>{item.productName}</h3>

            <p>Product ID: {item.productId}</p>
            <p>Quantity: {item.quantity}</p>
            <p>Unit Price: ₹{item.unitPrice}</p>
            <p>Total Price: ₹{item.totalPrice}</p>
            <p>
              <strong>Status:</strong> {item.status}
            </p>

            <p>
              <strong>Tracking Number:</strong>{" "}
              {item.trackingNumber || "Not assigned"}
            </p>

            {item.status !== "DELIVERED" &&
              item.status !== "CANCELLED" &&
              item.status !== "RETURNED" &&
              item.status !== "REFUNDED" && (
                <div>
                  {nextStatus === "SHIPPED" && (
                    <input
                      type="text"
                      placeholder="Enter tracking number"
                      value={trackingNumbers[item.itemId] ?? ""}
                      onChange={(e) =>
                        setTrackingNumbers((prev) => ({
                          ...prev,
                          [item.itemId]: e.target.value,
                        }))
                      }
                    />
                  )}

                  <button
                    onClick={() => updateStatus(item)}
                    disabled={updatingItem === item.itemId}
                  >
                    {updatingItem === item.itemId
                      ? "Updating..."
                      : `Update to ${nextStatus}`}
                  </button>
                </div>
              )}
          </div>
        );
      })}
    </div>
  );
};

export default SellerOrderDetails;
