import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Package, ChevronRight, XCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getOrders, cancelOrder } from '../services/api/orderService'
import { formatPrice, orderStatusClass, orderStatusLabel } from '../utils/helpers'
import EmptyState from '../components/EmptyState'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorState from '../components/ErrorState'

export default function OrdersPage() {
  const qc = useQueryClient()
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['orders'],
    queryFn:  async () => { const r = await getOrders(); return r.data },
  })

  const cancelMutation = useMutation({
    mutationFn: cancelOrder,
    onSuccess: () => {
      qc.invalidateQueries(['orders'])
      refetch()
    },
  })

  const orders = data?.orders || data || []

  if (isLoading) return <LoadingSpinner message="Loading your orders…" />
  if (isError)   return <ErrorState message="Failed to load orders." onRetry={refetch} />

  return (
    <div className="container-custom" style={{ padding: '2.5rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="section-heading">My Orders</h1>
        <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem' }}>{orders.length} order{orders.length !== 1 ? 's' : ''} found</p>
      </div>

      {orders.length === 0 ? (
        <EmptyState icon={Package} title="No orders yet"
          message="Once you place an order, it will appear here."
          ctaText="Shop Now" ctaTo="/products" />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[...orders].reverse().map((order, i) => (
            <motion.div key={order._id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="glass-card" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>

                {/* Left */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                    <Package size={16} color="#6366f1" />
                    <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--color-muted)' }}>
                      #{order._id?.slice(-8).toUpperCase()}
                    </span>
                    <span className={`badge ${orderStatusClass(order.status)}`}>{orderStatusLabel(order.status)}</span>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>
                    {order.items?.length || 0} item{(order.items?.length || 0) !== 1 ? 's' : ''}
                  </p>

                  {/* Mini item list */}
                  <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    {(order.items || []).slice(0, 3).map((item, j) => (
                      <div key={j} style={{ fontSize: '0.8rem', color: 'var(--color-muted)', display: 'flex', gap: '0.5rem' }}>
                        <span>•</span>
                        <span>{item.productId || 'Product'} × {item.quantity}</span>
                        <span style={{ color: '#6366f1' }}>{formatPrice(item.total)}</span>
                      </div>
                    ))}
                    {(order.items?.length || 0) > 3 && (
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>+{order.items.length - 3} more…</span>
                    )}
                  </div>
                </div>

                {/* Right */}
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontWeight: 700, fontSize: '1.15rem', color: '#6366f1', marginBottom: '0.25rem' }}>
                    {formatPrice(order.totalbill)}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', justifyContent: 'flex-end' }}>
                    {order.status === 'pending'  && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fbbf24', animation: 'pulse 2s infinite' }} />}
                    {order.status === 'confrom'  && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />}
                    {order.status === 'cancel'   && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} />}
                    <span style={{ fontSize: '0.78rem', color: 'var(--color-muted)' }}>
                      {order.status === 'pending' ? 'Processing…'
                        : order.status === 'confrom' ? 'Confirmed'
                        : 'Cancelled'}
                    </span>
                  </div>
                  {order.status === 'pending' && (
                    <button 
                      onClick={() => cancelMutation.mutate(order._id)}
                      disabled={cancelMutation.isPending}
                      style={{ 
                        marginTop: '0.75rem', 
                        fontSize: '0.75rem', 
                        color: '#ef4444', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.25rem',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '0.5rem',
                        fontWeight: 600
                      }}
                      className="hover-danger-bg"
                    >
                      <XCircle size={14} /> Cancel Order
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </div>
  )
}
