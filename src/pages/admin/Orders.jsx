import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import toast from "react-hot-toast";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    console.log("Admin Orders page loaded");

    const fetchOrders = async () => {
      try {
        console.log("Calling Admin Orders API...");

        const response = await api.get("/orders/admin?page=0&size=20");

        console.log("API Response:", response.data);

        setOrders(response.data.data.content || []);
      } catch (error) {
        console.log("API Error:", error);
        console.log("Status:", error.response?.status);
        console.log("Response:", error.response?.data);

        toast.error("Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);
  if (loading) return <h2>Loading orders...</h2>;

  return (
    <div className="admin-orders-page">
      <div className="admin-orders-header">
        <h1>Manage Orders</h1>
        <p>View and manage all customer orders.</p>
      </div>

      {orders.length === 0 ? (
        <div className="admin-orders-empty">
          <h3>No orders found</h3>
          <p>Customer orders will appear here.</p>
        </div>
      ) : (
        <div className="admin-orders-table-wrapper">
          <table className="admin-orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total Amount</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : "-"}
                  </td>
                  <td>{order.items?.length || 0}</td>
                  <td>₹{order.totalAmount}</td>
                  <td>{order.paymentMethod}</td>
                  <td>
                    <span
                      className={`order-status ${order.status?.toLowerCase()}`}
                    >
                      {order.status?.replaceAll("_", " ")}
                    </span>
                  </td>
                  <td>
                    <button
                      className="admin-view-order-btn"
                      onClick={() => navigate(`/admin/orders/${order.id}`)}
                    >
                      View Details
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

export default Orders;
