import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./Components/ProtectedRoute";

// *Authentication
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// !Customer pages
import Home from "./pages/customer/Home";
import Products from "./pages/customer/Products";
import ProductDetails from "./pages/customer/ProductDetails";
import Cart from "./pages/customer/Cart";
import Wishlist from "./pages/customer/Wishlist";
import Order from "./pages/customer/Order";
import Checkout from "./pages/customer/Checkout";
import OrderDetails from "./pages/customer/OrderDetails";
import Profile from "./pages/customer/Profile";

// * address
import Addresses from "./pages/address/Addresses";

// ^Seller pages
import SellerDashboard from "./pages/seller/Dashboard";
import AddProduct from "./pages/seller/AddProduct";
import ManageProduct from "./pages/seller/ManageProduct";
import SellerOrders from "./pages/seller/SellerOrders";
import SellerOrderDetails from "./pages/seller/SellerOrderDetails";

// *Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import ManageSellers from "./pages/admin/ManageSellers";
import AdminOrders from "./pages/admin/Orders";
import AdminOrder from "./pages/admin/Order";
import CategoryManagement from "./pages/admin/CategoryManagement";

// &Layouts
import CustomerLayout from "./layout/CustomerLayout";
import SellerLayout from "./layout/SellerLayout";
import AdminLayout from "./layout/AdminLayout";

const myroute = createBrowserRouter([
  // Authentication routes
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },

  // Customer routes
  {
    path: "/",
    element: <CustomerLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "profile",
        element: (
          <ProtectedRoute allowedRoles={["ROLE_CUSTOMER"]}>
            <Profile />
          </ProtectedRoute>
        ),
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "products/:id",
        element: <ProductDetails />,
      },
      {
        path: "cart",
        element: (
          <ProtectedRoute allowedRoles={["ROLE_CUSTOMER"]}>
            <Cart />
          </ProtectedRoute>
        ),
      },
      {
        path: "wishlist",
        element: (
          <ProtectedRoute allowedRoles={["ROLE_CUSTOMER"]}>
            <Wishlist />
          </ProtectedRoute>
        ),
      },
      {
        path: "addresses",
        element: (
          <ProtectedRoute allowedRoles={["ROLE_CUSTOMER"]}>
            <Addresses />
          </ProtectedRoute>
        ),
      },
      {
        path: "orders",
        element: (
          <ProtectedRoute allowedRoles={["ROLE_CUSTOMER"]}>
            <Order />
          </ProtectedRoute>
        ),
      },
      {
        path: "orders/:id",
        element: (
          <ProtectedRoute allowedRoles={["ROLE_CUSTOMER"]}>
            <OrderDetails />
          </ProtectedRoute>
        ),
      },
      {
        path: "checkout",
        element: (
          <ProtectedRoute allowedRoles={["ROLE_CUSTOMER"]}>
            <Checkout />
          </ProtectedRoute>
        ),
      },
    ],
  },

  // Seller routes
  {
    path: "/seller",
    element: (
      <ProtectedRoute allowedRoles={["ROLE_SELLER"]}>
        <SellerLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "dashboard",
        element: <SellerDashboard />,
      },
      {
        path: "add-product",
        element: <AddProduct />,
      },
      {
        path: "products",
        element: <ManageProduct />,
      },
      {
        path: "orders",
        element: <SellerOrders />,
      },
      {
        path: "orders/:orderId",
        element: <SellerOrderDetails />,
      },
    ],
  },

  // Admin routes
  {
    path: "/admin",
    element: (
      <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "dashboard",
        element: <AdminDashboard />,
      },
      {
        path: "sellers",
        element: <ManageSellers />,
      },
      {
        path: "orders",
        element: <AdminOrders />,
      },
      {
        path: "orders/:id",
        element: <AdminOrder />,
      },
      {
        path: "categories",
        element: <CategoryManagement />,
      },
    ],
  },
]);

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: "#222",
            color: "#fff",
            borderRadius: "8px",
          },
        }}
      />
      <RouterProvider router={myroute} />
    </>
  );
}

export default App;
