
import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import Logout from "../Components/Logout";
const SellerLayout = () => {
  return (
    <div className="seller-layout">
      <aside className="seller-sidebar">
        <h2>Seller Panel</h2>

        <nav>
          <NavLink to="/seller/dashboard">Dashboard</NavLink>
          <NavLink to="/seller/add-product">Add Product</NavLink>
          <NavLink to="/seller/products">Manage Products</NavLink>
          <NavLink to="/seller/orders">Orders</NavLink>
          <Logout />
        </nav>
      </aside>

      <main className="seller-main">
        <Outlet />
      </main>
    </div>
  );
};

export default SellerLayout;
