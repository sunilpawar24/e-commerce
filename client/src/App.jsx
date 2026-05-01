import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ProtectedRoute, AdminRoute, GuestRoute } from './routes/ProtectedRoute'
import MainLayout from './layouts/MainLayout'
import LoadingSpinner from './components/LoadingSpinner'

// ── Lazy-loaded pages (code splitting) ───────────────────────────────────────
const HomePage             = lazy(() => import('./pages/HomePage'))
const LoginPage            = lazy(() => import('./pages/LoginPage'))
const RegisterPage         = lazy(() => import('./pages/RegisterPage'))
const ProductsPage         = lazy(() => import('./pages/ProductsPage'))
const ProductDetailPage    = lazy(() => import('./pages/ProductDetailPage'))
const CartPage             = lazy(() => import('./pages/CartPage'))
const CheckoutPage         = lazy(() => import('./pages/CheckoutPage'))
const OrderConfirmationPage= lazy(() => import('./pages/OrderConfirmationPage'))
const OrdersPage           = lazy(() => import('./pages/OrdersPage'))
const ProfilePage          = lazy(() => import('./pages/ProfilePage'))
const WishlistPage         = lazy(() => import('./pages/WishlistPage'))
const AdminPage            = lazy(() => import('./pages/AdminPage'))
const AboutPage            = lazy(() => import('./pages/AboutPage'))
const ContactPage          = lazy(() => import('./pages/ContactPage'))
const FAQPage              = lazy(() => import('./pages/FAQPage'))

// ── 404 Not Found ─────────────────────────────────────────────────────────────
function NotFoundPage() {
  return (
    <div style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', textAlign: 'center', padding: '2rem' }}>
      <div style={{ fontSize: '5rem', fontFamily: 'Outfit', fontWeight: 800, color: '#6366f1', lineHeight: 1 }}>404</div>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-text)' }}>Page Not Found</h1>
      <p style={{ color: 'var(--color-muted)' }}>The page you're looking for doesn't exist.</p>
      <a href="/" className="btn-primary" style={{ marginTop: '0.5rem', textDecoration: 'none' }}>← Go Home</a>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingSpinner message="Loading page…" />}>
        <Routes>
          {/* ── Main layout (Navbar + Footer) ──────────────────────────── */}
          <Route element={<MainLayout />}>

            {/* Public routes */}
            <Route path="/"             element={<HomePage />}  />
            <Route path="/products"     element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/about"        element={<AboutPage />} />
            <Route path="/contact"      element={<ContactPage />} />
            <Route path="/faq"          element={<FAQPage />} />

            {/* Guest-only (redirect to / if logged in) */}
            <Route element={<GuestRoute />}>
              <Route path="/login"    element={<LoginPage />}    />
              <Route path="/register" element={<RegisterPage />} />
            </Route>

            {/* Protected (must be logged in) */}
            <Route element={<ProtectedRoute />}>
              <Route path="/cart"                     element={<CartPage />}             />
              <Route path="/checkout"                 element={<CheckoutPage />}         />
              <Route path="/order-confirmation/:id"   element={<OrderConfirmationPage />}/>
              <Route path="/orders"                   element={<OrdersPage />}           />
              <Route path="/profile"                  element={<ProfilePage />}          />
              <Route path="/wishlist"                 element={<WishlistPage />}         />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* ── Admin-only (Standalone Layout) ──────────────────────────── */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
