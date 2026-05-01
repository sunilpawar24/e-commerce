import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../hooks/useCart'
import { selectCartItems, selectCartTotal } from '../store/slices/cartSlice'
import { formatPrice, discountedPrice } from '../utils/helpers'
import EmptyState from '../components/EmptyState'
import LoadingSpinner from '../components/LoadingSpinner'

import { getProductImage } from '../utils/imageHelpers'

export default function CartPage() {
  const { cartLoading, removeFromCart, removingFromCart, clearCart, clearingCart } = useCart()
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)

  if (cartLoading) return <LoadingSpinner message="Loading cart…" />

  const deliveryFee = total > 499 ? 0 : 49
  const grandTotal  = total + deliveryFee

  return (
    <div className="container-custom" style={{ padding: '2.5rem 1.5rem' }}>
      <h1 className="section-heading" style={{ marginBottom: '0.5rem' }}>My Cart</h1>
      <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>
        {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
      </p>

      {items.length === 0 ? (
        <EmptyState icon={ShoppingBag} title="Your cart is empty"
          message="Add some products to get started."
          ctaText="Browse Products" ctaTo="/products" />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>

          {/* Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <AnimatePresence>
              {items.map((item) => {
                const product  = item.productId
                const name     = product?.name    || 'Product'
                const price    = product?.price   || 0
                const disc     = product?.discount || 0
                const netPrice = discountedPrice(price, disc)
                const placeholder = getProductImage(product)
                const imgSrc = product?.images?.[0] || placeholder
                const lineTotal = netPrice * (item.quantity || 1)
                const pid = (typeof product === 'object' && product !== null) ? product._id : item.productId || item._id;

                return (
                  <motion.div key={pid} layout
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, height: 0 }}
                    style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <Link to={`/products/${pid}`}>
                      <img src={imgSrc} alt={name} 
                        onError={(e) => { 
                          if (e.currentTarget.src !== placeholder) {
                            e.currentTarget.src = placeholder
                          }
                        }}
                        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '10px', flexShrink: 0 }} />
                    </Link>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h3 style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--color-text)', marginBottom: '0.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</h3>
                      <p style={{ fontSize: '0.78rem', color: 'var(--color-muted)', marginBottom: '0.4rem' }}>Qty: {item.quantity}</p>
                      <span style={{ fontWeight: 700, color: '#6366f1' }}>{formatPrice(netPrice)}</span>
                      {disc > 0 && <span style={{ marginLeft: '0.4rem', fontSize: '0.75rem', color: 'var(--color-muted)', textDecoration: 'line-through' }}>{formatPrice(price)}</span>}
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <p style={{ fontWeight: 700, color: 'var(--color-text)', marginBottom: '0.5rem' }}>{formatPrice(lineTotal)}</p>
                      <button onClick={() => removeFromCart(pid)} disabled={removingFromCart}
                        style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '8px', padding: '0.35rem', cursor: 'pointer', color: '#f87171', display: 'flex' }}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
              <Link to="/products" style={{ color: '#6366f1', fontSize: '0.875rem', textDecoration: 'none', fontWeight: 500 }}>← Continue Shopping</Link>
              <button 
                onClick={() => clearCart()} 
                disabled={clearingCart}
                style={{ background: 'transparent', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', padding: '0.5rem 1rem', cursor: 'pointer', color: '#ef4444', fontSize: '0.875rem', fontWeight: 600, transition: 'all 0.2s' }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(239,68,68,0.1)' }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'transparent' }}
              >
                {clearingCart ? 'Clearing...' : 'Clear Cart'}
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="glass-card" style={{ padding: '1.5rem', position: 'sticky', top: '5rem' }}>
            <h2 style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-text)', marginBottom: '1.25rem' }}>Order Summary</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                <span>Subtotal ({items.length} items)</span>
                <span style={{ color: 'var(--color-text)' }}>{formatPrice(total)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                <span>Delivery</span>
                <span style={{ color: deliveryFee === 0 ? '#10b981' : 'var(--color-text)' }}>{deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}</span>
              </div>
              {deliveryFee > 0 && (
                <p style={{ fontSize: '0.75rem', color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Tag size={12} /> Add {formatPrice(499 - total)} more for free delivery!
                </p>
              )}
            </div>
            <hr className="divider" style={{ margin: '0 0 1.25rem' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-text)', marginBottom: '1.5rem' }}>
              <span>Grand Total</span>
              <span style={{ color: '#6366f1' }}>{formatPrice(grandTotal)}</span>
            </div>
            <Link to="/checkout" className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.95rem', padding: '0.75rem', textDecoration: 'none', display: 'flex' }}>
              Checkout <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
