import React, { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";

const Dashboard = () => {
  let [products, setProducts] = useState([]);
  let [orders, setOrders] = useState([]);
  let [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const [productResponse, orderResponse] = await Promise.all([
        api.get("/products/my-products?page=0&size=100"),
        api.get("/orders/seller?page=0&size=100"),
      ]);

      setProducts(productResponse.data.data.content || []);
      setOrders(orderResponse.data.data.content || []);
    } catch (error) {
      console.error("Dashboard error:", error);
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return <h2>Loading dashboard...</h2>;
  }

  const pendingOrders = orders.filter((order) =>
    order.items?.some((item) => ["PLACED", "PENDING"].includes(item.status)),
  ).length;

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="seller-dashboard">
      <h1>Seller Dashboard</h1>
      <p>Welcome to your store dashboard.</p>

      <div className="dashboard-stats">
        <div className="dashboard-card">
          <h3>Total Products</h3>
          <h2>{products.length}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Orders</h3>
          <h2>{orders.length}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Pending Orders</h3>
          <h2>{pendingOrders}</h2>
        </div>

        <div className="dashboard-card">
          <h3>Recent Orders</h3>
          <h2>{recentOrders.length}</h2>
        </div>
      </div>

      <div className="recent-orders">
        <h2>Recent Orders</h2>

        {recentOrders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          recentOrders.map((order) => (
            <div className="recent-order-card" key={order.orderId}>
              <h3>Order #{order.orderId}</h3>

              <p>
                Products:{" "}
                {order.items?.map((item) => item.productName).join(", ")}
              </p>

              <p>
                Quantity:{" "}
                {order.items?.reduce((total, item) => total + item.quantity, 0)}
              </p>

              <p>Amount: ₹{order.sellerSubtotal}</p>

              <p>
                Status: {order.items?.map((item) => item.status).join(", ")}
              </p>

              <p>
                Date:{" "}
                {order.createdAt
                  ? new Date(order.createdAt).toLocaleDateString()
                  : "N/A"}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
