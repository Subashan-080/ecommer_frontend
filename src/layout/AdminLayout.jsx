
import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import Logout from "../Components/Logout";

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2>Admin Panel</h2>

        <nav>
          <NavLink to="/admin/dashboard">Dashboard</NavLink>
          <NavLink to="/admin/sellers">Manage Sellers</NavLink>
          <NavLink to="/admin/orders">Manage Orders</NavLink>
          <NavLink to="/admin/categories">Manage Categories</NavLink>
        </nav>

        <Logout />
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
