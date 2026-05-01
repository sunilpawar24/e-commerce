# ShopEase Frontend (React + Vite + Tailwind CSS)

A production-ready, highly interactive E-commerce frontend built with modern technologies.

## 🚀 Tech Stack
- **React 19 (Vite)**
- **Tailwind CSS 4** (Modern UI & Animations)
- **React Router 7** (Routing & Navigation)
- **Redux Toolkit** (Global State Management)
- **React Query (TanStack)** (Server State & Caching)
- **Axios** (Centralized API client with Interceptors)
- **Framer Motion** (Smooth transitions & Micro-interactions)
- **Lucide React** (Beautiful Icons)
- **React Hook Form** (Form Validation)
- **React Hot Toast** (Notifications)

## 📁 Project Structure
- `src/components/`: Reusable UI components (ProductCard, Skeletons, etc.)
- `src/pages/`: All main application pages.
- `src/layouts/`: Sticky Navbar, Footer, and Main Layout.
- `src/services/api/`: Centralized API service layer with Axios instance.
- `src/hooks/`: Custom hooks for Auth, Cart, Wishlist, and Debounce.
- `src/store/`: Redux store and slices (Auth, Cart, Wishlist).
- `src/utils/`: Shared helper functions for formatting and calculations.
- `src/routes/`: Route guards (Protected, Admin, Guest).

## ✨ Key Features
- **Modern UI**: Dark-themed, glassmorphism aesthetics with smooth transitions.
- **Authentication**: Complete JWT-based login, register, and profile management.
- **Product Catalog**: GRID layout with debounced search, filtering, and sorting.
- **Shopping Cart**: Persistent, synced with backend, with quantity management.
- **Wishlist**: Save favorite products with backend synchronization.
- **Checkout Flow**: Two-step secure checkout (Address -> Review & Pay).
- **Admin Panel**: Product CRUD (Create, Read, Update, Delete), User role management, and Order status tracking.
- **SEO & Performance**: Lazy loading, code splitting, and semantic HTML.

## 🛠️ Getting Started

### 1. Install Dependencies
```bash
cd client
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
The frontend will be available at `http://localhost:3002`.

### 3. Backend Integration
Ensure the backend is running on `http://localhost:3005`. The Vite config is pre-configured with a proxy to handle API requests seamlessly.

## 📦 Production Build
```bash
npm run build
```
The optimized build will be generated in the `dist` folder.
