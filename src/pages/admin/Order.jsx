import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import toast from "react-hot-toast";

const Order = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");

  const fetchOrder = async () => {
    try {
      const response = await api.get(`/orders/${id}`);
      setOrder(response.data.data);
      setStatus(response.data.data.status);
    } catch (error) {
      toast.error("Failed to fetch order details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const handleStatusUpdate = async () => {
    try {
      await api.patch(`/orders/${id}/status?status=${status}`);

      toast.success("Order status updated successfully");
      fetchOrder();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update order status",
      );
    }
  };

  if (loading) return <h2>Loading order details...</h2>;

  if (!order) return <h2>Order not found</h2>;

  return (
    <div className="admin-order-details">
      <button
        className="admin-back-btn"
        onClick={() => navigate("/admin/orders")}
      >
        ← Back to Orders
      </button>

      <h1>Order Details</h1>
      <p className="admin-order-id">Order #{order.id}</p>

      <div className="admin-order-info">
        <div>
          <h3>Order Information</h3>
          <p>
            <strong>Order Date:</strong>{" "}
            {order.createdAt ? new Date(order.createdAt).toLocaleString() : "-"}
          </p>
          <p>
            <strong>Payment Method:</strong> {order.paymentMethod}
          </p>
          <p>
            <strong>Total Amount:</strong> ₹{order.totalAmount}
          </p>
          <p>
            <strong>Tracking Number:</strong>{" "}
            {order.trackingNumber || "Not assigned"}
          </p>
          <p>
            <strong>Shipping Address:</strong> {order.shippingAddress}
          </p>
        </div>

        <div className="admin-status-update">
          <h3>Update Order Status</h3>

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="CONFIRMED">CONFIRMED</option>
            <option value="PROCESSING">PROCESSING</option>
            <option value="SHIPPED">SHIPPED</option>
            <option value="OUT_FOR_DELIVERY">OUT FOR DELIVERY</option>
            <option value="DELIVERED">DELIVERED</option>
            <option value="CANCELLED">CANCELLED</option>
          </select>

          <button onClick={handleStatusUpdate}>Update Status</button>
        </div>
      </div>

      <div className="admin-order-items">
        <h2>Ordered Products</h2>

        {order.items?.map((item) => (
          <div className="admin-order-item" key={item.productId}>
            <div className="admin-item-image">
              {item.thumbnailUrl ? (
                <img src={item.thumbnailUrl} alt={item.productName} />
              ) : (
                <span>No Image</span>
              )}
            </div>

            <div className="admin-item-info">
              <h3>{item.productName}</h3>
              <p>Quantity: {item.quantity}</p>
              <p>Unit Price: ₹{item.unitPrice}</p>
              <p>Total: ₹{item.totalPrice}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Order;
