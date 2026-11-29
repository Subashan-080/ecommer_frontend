import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const SellerOrders = () => {
  let [orders, setOrders] = useState([]);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState("");

  let navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get("/orders/seller");

      setOrders(response.data.data.content || []);
    } catch (error) {
      console.error("Error fetching seller orders:", error);
      setError("Unable to load orders. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading orders...</h2>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="seller-orders">
      <h1>My Orders</h1>
      <p>Manage orders received for your products.</p>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.orderId}>
                <td>#{order.orderId}</td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td>{order.items?.length || 0}</td>
                <td>₹{order.sellerSubtotal}</td>
                <td>{order.status}</td>
                <td>
                  <button
                    onClick={() => navigate(`/seller/orders/${order.orderId}`)}
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default SellerOrders;
