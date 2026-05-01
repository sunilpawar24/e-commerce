# 🚀 Backend API Documentation - Ecommerce Web

This guide is for frontend developers to integrate the backend APIs into the application.

- **Base URL**: `http://localhost:3005`
- **Port**: `3005`
- **Content-Type**: `application/json`

---

## 🔐 Authentication & Security

The backend uses **JWT (JSON Web Tokens)** for authentication. Tokens are stored in a cookie named `token` or can be handled via local storage on the frontend. Protected routes require the user to be logged in.

---

## 🛠 User APIs (`/user`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| **POST** | `/user/register` | Register a new user | No |
| **POST** | `/user/login` | Login and get JWT token | No |
| **GET** | `/user/profile` | Get current user profile | Yes |
| **GET** | `/user/logout` | Logout user (clears cookie) | Yes |
| **PUT** | `/user/update` | Update user profile details | Yes |
| **POST** | `/user/forget-password` | Send reset password email | No |
| **POST** | `/user/reset-password/:token` | Reset password using token | No |

### Request Bodies (User)

**Register User:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user" // optional: 'user' or 'admin'
}
```

**Login User:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Update User:**
```json
{
  "username": "john_updated",
  "email": "john_new@example.com"
}
```

---

## 📦 Product APIs (`/product`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/product/all` | Get all products | No |
| **GET** | `/product/:id` | Get details of a single product | No |
| **POST** | `/product/add` | Add a new product | Yes (Admin Only) |
| **PUT** | `/product/:id` | Update product details | Yes (Admin Only) |
| **DELETE** | `/product/:id` | Delete a product | Yes (Admin Only) |
| **PUT** | `/product/update-stock/:id` | Update product stock level | Yes (Admin Only) |

### Request Bodies (Product)

**Add/Update Product:**
```json
{
  "name": "Nike Air Max",
  "description": "Comfortable running shoes",
  "stock": 50,
  "price": 120,
  "discount": 10,
  "isNewProduct": true,
  "sku": "NIKE-AM-001",
  "images": ["url1", "url2"],
  "brand": "Nike",
  "category": "Shoes"
}
```

---

## 🛒 Cart APIs (`/cart`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/cart/all` | Get all items in user's cart | Yes |
| **POST** | `/cart/add` | Add an item to the cart | Yes |
| **DELETE** | `/cart/product/:id` | Remove a specific item from cart | Yes |
| **DELETE** | `/cart/clear` | Clear the entire cart | Yes |

### Request Bodies (Cart)

**Add to Cart:**
```json
{
  "productId": "PRODUCT_ID_HERE",
  "quantity": 2
}
```

---

## 📦 Order APIs (`/order`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| **POST** | `/order/add` | Place a new order | Yes |
| **GET** | `/order/all` | Get user's order history | Yes |
| **PUT** | `/order/cancel/:id` | Cancel a pending order | Yes |

### Request Bodies (Order)

**Create Order:**
```json
{
  "items": [
    { "productId": "PROD_ID_1", "quantity": 1 },
    { "productId": "PROD_ID_2", "quantity": 2 }
  ]
}
```

---

## ❤️ Wishlist APIs (`/wishlist`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/wishlist/all` | Get all wishlist items | Yes |
| **POST** | `/wishlist/add` | Add product to wishlist | Yes |
| **DELETE** | `/wishlist/product/:id` | Remove product from wishlist | Yes |

---

## 👑 Admin APIs (`/admin`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| **GET** | `/admin/all/user` | Get list of all users | Yes (Admin) |
| **DELETE** | `/admin/user/:id` | Delete a user account | Yes (Admin) |
| **PUT** | `/admin/user/:id/role` | Change a user's role | Yes (Admin) |
| **GET** | `/admin/all/orders` | View all orders (System wide) | Yes (Admin) |
| **PUT** | `/admin/order/:id/status` | Update order delivery status | Yes (Admin) |

### Request Bodies (Admin)

**Update User Role:**
```json
{ "role": "admin" } // or 'user'
```

**Update Order Status:**
```json
{ "status": "Shipped" } // e.g., 'Pending', 'Shipped', 'Delivered', 'Cancelled'
```

---

## 🤖 Chat Bot API (`/bot`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| **POST** | `/bot/chat` | Send a message to AI bot | Yes |

### Request Body (Chat)
```json
{
  "message": "Hello, how can I track my order?"
}
```
