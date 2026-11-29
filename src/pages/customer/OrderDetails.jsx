import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";

const OrderDetails = () => {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        const response = await api.get(`/orders/${id}`);
        setOrder(response.data.data);
      } catch (error) {
        console.error("Order details error:", error);
        setError(
          error.response?.data?.message || "Unable to load order details.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [id]);

  if (loading) return <h2>Loading order details...</h2>;

  if (error) return <p>{error}</p>;

  if (!order) return <p>Order not found.</p>;

  return (
    <div className="order-details-page">
      <h1>Order Details</h1>

      <div className="order-details-card">
        <h2>Order #{order.id}</h2>

        <div className="order-tracking">
          <h2>Order Tracking</h2>

          {["CANCELLED", "RETURNED", "REFUNDED"].includes(order.status) ? (
            <div className="special-order-status">
              <h3>{order.status.replaceAll("_", " ")}</h3>
              <p>
                {order.status === "CANCELLED"
                  ? "This order has been cancelled."
                  : order.status === "RETURNED"
                    ? "This order has been returned."
                    : "This order has been refunded."}
              </p>
            </div>
          ) : (
            [
              "CONFIRMED",
              "PROCESSING",
              "SHIPPED",
              "OUT_FOR_DELIVERY",
              "DELIVERED",
            ].map((status, index, statuses) => {
              const currentIndex = statuses.indexOf(order.status);
              const completed = index <= currentIndex;

              return (
                <div className="tracking-step" key={status}>
                  <span
                    className={
                      completed ? "tracking-dot completed" : "tracking-dot"
                    }
                  >
                    {completed ? "✓" : index + 1}
                  </span>

                  <span
                    className={
                      completed
                        ? "tracking-label completed-text"
                        : "tracking-label"
                    }
                  >
                    {status.replaceAll("_", " ")}
                  </span>
                </div>
              );
            })
          )}
        </div>

        <p>Payment Method: {order.paymentMethod}</p>
        <p>Total Amount: ₹{order.totalAmount}</p>
        <p>Tracking Number: {order.trackingNumber || "Not available"}</p>
        <p>Shipping Address: {order.shippingAddress}</p>
        <p>Order Date: {new Date(order.createdAt).toLocaleString()}</p>

        <h2>Ordered Products</h2>

        {order.items?.map((item, index) => (
          <div className="order-detail-item" key={index}>
            {item.thumbnailUrl && (
              <img src={item.thumbnailUrl} alt={item.productName} />
            )}

            <h3>{item.productName}</h3>
            <p>Quantity: {item.quantity}</p>
            <p>Unit Price: ₹{item.unitPrice}</p>
            <p>Total Price: ₹{item.totalPrice}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderDetails;
