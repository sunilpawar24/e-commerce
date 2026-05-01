import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ShoppingCart, Heart, User, Search, Menu, X, Package, LogOut, Settings, Home, ShoppingBag, Info, Phone, ChevronRight } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../hooks/useAuth'
import { selectIsAuthenticated, selectUser, selectIsAdmin } from '../store/slices/authSlice'
import { selectCartItemCount } from '../store/slices/cartSlice'
import { selectWishlistItems } from '../store/slices/wishlistSlice'
import { getInitials } from '../utils/helpers'

export default function Navbar() {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const user            = useSelector(selectUser)
  const isAdmin         = useSelector(selectIsAdmin)
  const cartCount       = useSelector(selectCartItemCount)
  const wishlistItems   = useSelector(selectWishlistItems)
  const wishlistCount   = wishlistItems?.length || 0
  const { logout }      = useAuth()
  const navigate        = useNavigate()

  const [mobileOpen,   setMobileOpen]   = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [searchOpen,   setSearchOpen]   = useState(false)
  const [searchQuery,  setSearchQuery]  = useState('')
  const [scrolled,     setScrolled]     = useState(false)

  const userMenuRef = useRef(null)
  const searchRef   = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handler = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setUserMenuOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus()
  }, [searchOpen])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [navigate])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  const navLinks = [
    { to: '/',         label: 'Home',     icon: <Home size={16} /> },
    { to: '/products', label: 'Products', icon: <ShoppingBag size={16} /> },
    { to: '/about',    label: 'About',    icon: <Info size={16} /> },
    { to: '/contact',  label: 'Contact',  icon: <Phone size={16} /> },
  ]

  /* ── Badge helper ─────────────────────────────────────────── */
  const Badge = ({ count }) => {
    if (!count) return null
    return (
      <motion.span
        key={count}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="nav-badge"
      >
        {count > 99 ? '99+' : count}
      </motion.span>
    )
  }

  /* ── Icon button helper ───────────────────────────────────── */
  const IconBtn = ({ to, icon, badge, label, onClick, className = '' }) => {
    const inner = (
      <>
        {icon}
        {badge > 0 && <Badge count={badge} />}
        <span className="nav-icon-label">{label}</span>
      </>
    )
    if (to) return <Link to={to} className={`nav-icon-btn ${className}`} aria-label={label}>{inner}</Link>
    return <button onClick={onClick} className={`nav-icon-btn ${className}`} aria-label={label}>{inner}</button>
  }

  return (
    <>
      <header className={`navbar-wrapper ${scrolled ? 'navbar-scrolled' : ''}`}>
        <nav className="navbar-inner">
          {/* ── Logo ──────────────────────────────────────────── */}
          <Link to="/" className="navbar-logo">
            <motion.div
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              className="navbar-logo-icon"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
            </motion.div>
            <span className="navbar-logo-text">
              SHOP<span className="navbar-logo-accent">EASE</span>
            </span>
          </Link>

          {/* ── Desktop Nav Links ─────────────────────────────── */}
          <div className="navbar-links">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `navbar-link ${isActive ? 'navbar-link-active' : ''}`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        className="navbar-link-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* ── Right Actions ─────────────────────────────────── */}
          <div className="navbar-actions">
            {/* Search */}
            <IconBtn
              icon={<Search size={19} />}
              label="Search"
              onClick={() => setSearchOpen(!searchOpen)}
            />

            {/* Wishlist */}
            <IconBtn
              to="/wishlist"
              icon={<Heart size={19} />}
              badge={wishlistCount}
              label="Wishlist"
              className="navbar-hide-mobile"
            />

            {/* Cart */}
            <IconBtn
              to="/cart"
              icon={<ShoppingCart size={19} />}
              badge={cartCount}
              label="Cart"
            />

            {/* Divider */}
            <div className="navbar-divider" />

            {/* Auth */}
            {isAuthenticated ? (
              <div className="navbar-user-wrap" ref={userMenuRef}>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="navbar-avatar-btn"
                >
                  <div className="navbar-avatar">
                    {getInitials(user?.username)}
                  </div>
                  <span className="navbar-username">{user?.username}</span>
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 12, scale: 0.96 }}
                      transition={{ duration: 0.18 }}
                      className="navbar-dropdown"
                    >
                      <div className="navbar-dropdown-header">
                        <div className="navbar-avatar navbar-avatar-lg">
                          {getInitials(user?.username)}
                        </div>
                        <div>
                          <p className="navbar-dropdown-name">{user?.username}</p>
                          <p className="navbar-dropdown-role">{isAdmin ? 'Admin' : 'Member'}</p>
                        </div>
                      </div>

                      <div className="navbar-dropdown-body">
                        <Link to="/profile" onClick={() => setUserMenuOpen(false)} className="navbar-dropdown-item">
                          <User size={16} /> My Profile <ChevronRight size={14} className="navbar-dropdown-arrow" />
                        </Link>
                        <Link to="/orders" onClick={() => setUserMenuOpen(false)} className="navbar-dropdown-item">
                          <Package size={16} /> My Orders <ChevronRight size={14} className="navbar-dropdown-arrow" />
                        </Link>
                        <Link to="/wishlist" onClick={() => setUserMenuOpen(false)} className="navbar-dropdown-item">
                          <Heart size={16} /> Wishlist <ChevronRight size={14} className="navbar-dropdown-arrow" />
                        </Link>
                        {isAdmin && (
                          <Link to="/admin" onClick={() => setUserMenuOpen(false)} className="navbar-dropdown-item">
                            <Settings size={16} /> Admin Panel <ChevronRight size={14} className="navbar-dropdown-arrow" />
                          </Link>
                        )}
                      </div>

                      <div className="navbar-dropdown-footer">
                        <button onClick={() => { setUserMenuOpen(false); logout() }} className="navbar-dropdown-logout">
                          <LogOut size={16} /> Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="navbar-auth-btns">
                <Link to="/login" className="navbar-login-btn">Login</Link>
                <Link to="/register" className="navbar-join-btn">Join Now</Link>
              </div>
            )}

            {/* Mobile toggle */}
            <button
              className="navbar-mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        {/* ── Search Overlay ───────────────────────────────────── */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="navbar-search-panel"
            >
              <form onSubmit={handleSearch} className="navbar-search-form">
                <Search size={20} className="navbar-search-icon" />
                <input
                  ref={searchRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, brands, categories..."
                  className="navbar-search-input"
                />
                <button type="submit" className="navbar-search-submit">Search</button>
                <button type="button" onClick={() => setSearchOpen(false)} className="navbar-search-close">
                  <X size={18} />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Mobile Menu ──────────────────────────────────────── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="navbar-mobile-menu"
            >
              {navLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `navbar-mobile-link ${isActive ? 'navbar-mobile-link-active' : ''}`
                  }
                >
                  {l.icon} {l.label}
                </NavLink>
              ))}
              <div className="navbar-mobile-divider" />
              <NavLink to="/wishlist" onClick={() => setMobileOpen(false)} className="navbar-mobile-link">
                <Heart size={16} /> Wishlist {wishlistCount > 0 && <span className="nav-badge-inline">{wishlistCount}</span>}
              </NavLink>
              <NavLink to="/cart" onClick={() => setMobileOpen(false)} className="navbar-mobile-link">
                <ShoppingCart size={16} /> Cart {cartCount > 0 && <span className="nav-badge-inline">{cartCount}</span>}
              </NavLink>
              
              {!isAuthenticated && (
                <>
                  <div className="navbar-mobile-divider" />
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="navbar-mobile-link">
                    <User size={16} /> Login
                  </Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="navbar-mobile-link text-primary">
                    <Sparkles size={16} /> Join ShopEase
                  </Link>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Backdrop for mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="navbar-backdrop"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
