# E-Commerce Frontend

A responsive full-stack e-commerce web application frontend built using React and Vite. The application provides separate interfaces for customers, sellers, and administrators, with authentication and role-based access.

## Live Demo

**Frontend:** https://ecommer-frontend-azure.vercel.app

**Backend:** https://ecommerce-backend-v79g.onrender.com

## Technologies Used

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM
- React Hot Toast
- TanStack Query
- Recharts
- JWT Authentication

## Features

### Customer
- User registration and login
- Browse products and categories
- Search and filter products
- View product details
- Shopping cart management
- Wishlist management
- Manage delivery addresses
- Place orders using Cash on Delivery
- View order history and order details
- Track order status

### Seller
- Seller registration
- Seller dashboard
- Add new products
- Manage product listings
- View customer orders
- Update order item status

### Admin
- Admin dashboard
- View dashboard statistics
- Manage seller approval requests
- Manage orders
- Role-based access control

## Project Structure

```text
src/
├── components/
├── layouts/
├── pages/
├── services/
├── routes/
├── assets/
├── App.jsx
└── main.jsx
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Subashan-080/ecommer_frontend.git
```

### 2. Navigate to the Project Folder

```bash
cd ecommer_frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

For production, configure the deployed backend URL:

```env
VITE_API_BASE_URL=https://ecommerce-backend-v79g.onrender.com/api
```

### 5. Run the Application

```bash
npm run dev
```

The application will run at:

http://localhost:5173

### 6. Build for Production

```bash
npm run build
```

## Backend Integration

The frontend communicates with a Spring Boot REST API using Axios.

Backend repository:

https://github.com/Subashan-080/ecommerce-backend

The backend provides authentication, product management, categories, brands, cart, wishlist, addresses, orders, and other application services.

## Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** Railway MySQL

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Backend API base URL |

Do not commit `.env` files or sensitive credentials to GitHub.

## Author

**Subashan K.**

GitHub: https://github.com/Subashan-080

---

*This project was developed to demonstrate full-stack web development concepts, REST API integration, authentication, role-based authorization, and e-commerce application workflows.*
