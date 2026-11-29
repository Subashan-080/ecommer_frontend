import React from 'react'
import { Link } from 'react-router-dom';
const Footer = () => {
  return (
    <footer>
        <div className="footer-container">

        <div className="footer-about">
          <h2>MyStore</h2>
          <p>
            Discover quality products at amazing prices.
            Your shopping experience matters to us.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/wishlist">Wishlist</Link>
        </div>

        <div className="footer-links">
          <h3>Account</h3>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/orders">My Orders</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@mystore.com</p>
          <p>Customer Support</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 MyStore. All Rights Reserved.</p>
      </div>




    </footer>
  )
}

export default Footer