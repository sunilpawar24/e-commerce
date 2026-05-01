import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { CheckCircle, Package, ArrowRight, Home } from 'lucide-react'
import { getOrders } from '../services/api/orderService'
import { formatPrice, orderStatusClass, orderStatusLabel } from '../utils/helpers'

export default function OrderConfirmationPage() {
  const { id } = useParams()

  const { data, isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn:  async () => { const r = await getOrders(); return r.data },
  })

  const orders = data?.orders || data || []
  const order  = orders.find((o) => o._id === id) || orders[orders.length - 1]

  return (
    <div className="container-custom" style={{ padding: '4rem 1.5rem', maxWidth: '600px', margin: '0 auto' }}>
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', duration: 0.5 }}
        style={{ textAlign: 'center' }}>

        {/* Success Icon */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            style={{ width: '5rem', height: '5rem', borderRadius: '50%', background: 'rgba(16,185,129,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #10b981' }}>
            <CheckCircle size={36} color="#10b981" />
          </motion.div>
        </div>

        <h1 style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '2rem', color: 'var(--color-text)', marginBottom: '0.5rem' }}>
          Order Placed! 🎉
        </h1>
        <p style={{ color: 'var(--color-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
          Thank you for shopping with ShopEase. Your order has been confirmed and is being processed.
        </p>

        {/* Order details card */}
        {!isLoading && order && (
          <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'left', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Package size={18} color="#6366f1" />
                <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-text)' }}>Order Details</span>
              </div>
              <span className={`badge ${orderStatusClass(order.status)}`}>
                {orderStatusLabel(order.status)}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <span style={{ color: 'var(--color-muted)' }}>Order ID</span>
                <span style={{ color: 'var(--color-text)', fontFamily: 'monospace', fontSize: '0.8rem' }}>
                  #{order._id?.slice(-8).toUpperCase()}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <span style={{ color: 'var(--color-muted)' }}>Items</span>
                <span style={{ color: 'var(--color-text)' }}>{order.items?.length || 0}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <span style={{ color: 'var(--color-muted)' }}>Total</span>
                <span style={{ color: '#6366f1', fontWeight: 700 }}>{formatPrice(order.totalbill)}</span>
              </div>
            </div>

            <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '10px', padding: '0.75rem', fontSize: '0.8rem', color: '#34d399' }}>
              ✅ Estimated delivery: 3–5 business days
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/orders" className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Package size={15} /> View Orders
          </Link>
          <Link to="/" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Home size={15} /> Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
