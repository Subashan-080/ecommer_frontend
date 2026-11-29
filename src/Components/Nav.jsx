
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logout from "./Logout";

const Nav = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (keyword.trim()) {
      navigate(`/products?keyword=${encodeURIComponent(keyword.trim())}`);
      setKeyword("");
    }
  };

  return (
    <nav>
      <div>
        <Link to="/">Home</Link>
      </div>

      <ul>
        <Link to="/"><li>Home</li></Link>
        <Link to="/products"><li>Products</li></Link>

        <li>
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search products..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>
        </li>

        {token && (
          <>
            <Link to="/profile"><li>My Profile</li></Link>
            <li><Link to="/orders">Orders</Link></li>
            <Link to="/wishlist"><li>Wishlist</li></Link>
            <Link to="/cart"><li>Cart</li></Link>
            <li><Logout /></li>
          </>
        )}

        {!token && (
          <>
            <Link to="/login"><li>Login</li></Link>
            <Link to="/register"><li>Register</li></Link>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Nav;
