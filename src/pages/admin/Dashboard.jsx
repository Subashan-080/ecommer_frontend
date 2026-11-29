
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import toast from "react-hot-toast";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSellers: 0,
    pendingSellers: 0,
    totalProducts: 0,
  });

  const [loading, setLoading] = useState(true);

  const fetchDashboardStats = async () => {
    try {
      const response = await api.get("/admin/dashboard");
      setStats(response.data.data);
    } catch (error) {
      console.error("Dashboard error:", error);
      toast.error("Failed to load dashboard statistics");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  if (loading) {
    return <h2>Loading admin dashboard...</h2>;
  }

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <p>Welcome to your administration panel.</p>

      <div className="admin-dashboard-stats">
        <div className="admin-dashboard-card">
          <h3>Total Users</h3>
          <h2>{stats.totalUsers}</h2>
        </div>

        <div className="admin-dashboard-card">
          <h3>Total Sellers</h3>
          <h2>{stats.totalSellers}</h2>
        </div>

        <div className="admin-dashboard-card">
          <h3>Pending Approvals</h3>
          <h2>{stats.pendingSellers}</h2>
        </div>

        <div className="admin-dashboard-card">
          <h3>Total Products</h3>
          <h2>{stats.totalProducts}</h2>
        </div>
      </div>

      <div className="admin-dashboard-actions">
        <h2>Management</h2>

        <Link to="/admin/categories" className="admin-action-link">
          Manage Categories
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
