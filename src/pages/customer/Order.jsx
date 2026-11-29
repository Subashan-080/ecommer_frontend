import React, { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
const Order = () => {
  const navigate = useNavigate();
  let [orders, setOrders] = useState([]);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get("/orders");
        setOrders(response.data.data.content || []);
      } catch (error) {
        console.error("Orders error:", error);
        setError(error.response?.data?.message || "Unable to load orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?",
    );

    if (!confirmCancel) return;

    try {
      await api.patch(`/orders/${orderId}/cancel`, null, {
        params: {
          reason: "Cancelled by customer",
        },
      });

      toast.success("Order cancelled successfully!");

      const response = await api.get("/orders");
      setOrders(response.data.data.content || []);
    } catch (error) {
      console.error("Cancel order error:", error);
      toast.error(error.response?.data?.message || "Unable to cancel order.");
    }
  };

  if (loading) {
    return <h2>Loading your orders...</h2>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.id}>
            <h2>Order #{order.id}</h2>
            <button
              className="view-order-btn"
              onClick={() => navigate(`/orders/${order.id}`)}
            >
              View Details
            </button>

            <p>Status: {order.status}</p>

            {["PENDING", "CONFIRMED", "PROCESSING"].includes(order.status) && (
              <button
                className="cancel-order-btn"
                onClick={() => handleCancelOrder(order.id)}
              >
                Cancel Order
              </button>
            )}

            <p>Payment: {order.paymentMethod}</p>
            <p>Total: ₹{order.totalAmount}</p>
            <p>Tracking Number: {order.trackingNumber || "Not available"}</p>
            <p>Shipping Address: {order.shippingAddress}</p>
            <p>Order Date: {new Date(order.createdAt).toLocaleString()}</p>

            <h3>Ordered Products</h3>

            {order.items?.map((item, index) => (
              <div className="order-item" key={index}>
                <p>Product: {item.productName}</p>
                <p>Quantity: {item.quantity}</p>
                <p>Price: ₹{item.unitPrice}</p>
                <p>Total: ₹{item.totalPrice}</p>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
};

export default Order;
