import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { useSelector, useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { MapPin, CreditCard, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { createOrder } from '../services/api/orderService'
import { selectCartItems, selectCartTotal, clearCart } from '../store/slices/cartSlice'
import { formatPrice, discountedPrice } from '../utils/helpers'
import EmptyState from '../components/EmptyState'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '../hooks/useCart'

export default function CheckoutPage() {
  const navigate  = useNavigate()
  const dispatch  = useDispatch()
  const items     = useSelector(selectCartItems)
  const total     = useSelector(selectCartTotal)
  const { clearCart: clearBackendCart } = useCart()
  const [step, setStep] = useState(1) // 1=address, 2=review

  const { register, handleSubmit, formState: { errors }, getValues } = useForm()

  const deliveryFee = total > 499 ? 0 : 49
  const grandTotal  = total + deliveryFee

  const orderMutation = useMutation({
    mutationFn: createOrder,
    onSuccess: (res) => {
      dispatch(clearCart())
      clearBackendCart()
      const orderId = res.data?.order?._id || res.data?._id || 'new'
      toast.success('Order placed successfully! 🎉')
      navigate(`/order-confirmation/${orderId}`)
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || 'Failed to place order')
    },
  })

  const handlePlaceOrder = () => {
    const addr  = getValues()
    const payload = {
      items: items.map((item) => {
        const product  = item.productId
        const pid      = typeof product === 'object' ? product?._id : product
        const price    = product?.price || 0
        const disc     = product?.discount || 0
        const netPrice = discountedPrice(price, disc)
        const qty      = item.quantity || 1
        return { productId: pid, quantity: qty, price: netPrice, total: netPrice * qty }
      }),
      totalbill:       grandTotal,
      shippingAddress: addr,
    }
    orderMutation.mutate(payload)
  }

  if (items.length === 0) {
    return (
      <div className="container-custom" style={{ padding: '2.5rem 1.5rem' }}>
        <EmptyState icon={ShoppingBag} title="Nothing to checkout" message="Add items to your cart first." ctaText="Shop Now" ctaTo="/products" />
      </div>
    )
  }

  return (
    <div className="container-custom" style={{ padding: '2.5rem 1.5rem' }}>
      <h1 className="section-heading" style={{ marginBottom: '0.5rem' }}>Checkout</h1>

      {/* Steps */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
        {[{ n: 1, label: 'Address' }, { n: 2, label: 'Review & Pay' }].map(({ n, label }) => (
          <div key={n} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '2rem', height: '2rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem', background: step >= n ? '#6366f1' : 'var(--color-surface-2)', color: step >= n ? 'white' : 'var(--color-muted)', border: step >= n ? 'none' : '1px solid var(--color-border)', transition: 'all 0.3s' }}>{n}</div>
            <span style={{ fontSize: '0.85rem', color: step >= n ? 'var(--color-text)' : 'var(--color-muted)', fontWeight: step === n ? 600 : 400 }}>{label}</span>
            {n < 2 && <div style={{ width: '2rem', height: '1px', background: 'var(--color-border)' }} />}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>

        {/* Left – form or review */}
        <div>
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} className="glass-card" style={{ padding: '1.5rem' }}>
              <h2 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-text)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={18} color="#6366f1" /> Shipping Address
              </h2>
              <form onSubmit={handleSubmit(() => setStep(2))} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { id: 'fullName', label: 'Full Name',   placeholder: 'John Doe',       rules: { required: 'Required' } },
                  { id: 'phone',    label: 'Phone',        placeholder: '+91 9876543210',  rules: { required: 'Required' } },
                  { id: 'address',  label: 'Address',      placeholder: '123 Main Street', rules: { required: 'Required' } },
                  { id: 'city',     label: 'City',         placeholder: 'Mumbai',          rules: { required: 'Required' } },
                  { id: 'pincode',  label: 'Pincode',      placeholder: '400001',          rules: { required: 'Required' } },
                  { id: 'state',    label: 'State',        placeholder: 'Maharashtra',     rules: { required: 'Required' } },
                ].map((f) => (
                  <div key={f.id}>
                    <label className="form-label">{f.label}</label>
                    <input className="form-input" placeholder={f.placeholder} {...register(f.id, f.rules)} />
                    {errors[f.id] && <p style={{ color: '#f87171', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors[f.id].message}</p>}
                  </div>
                ))}
                <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem', justifyContent: 'center' }}>Continue to Review</button>
              </form>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} className="glass-card" style={{ padding: '1.5rem' }}>
              <h2 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-text)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} color="#6366f1" /> Review Your Order
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {items.map((item, i) => {
                  const p       = item.productId
                  const name    = p?.name || 'Product'
                  const price   = discountedPrice(p?.price || 0, p?.discount || 0)
                  const qty     = item.quantity || 1
                  return (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: 'var(--color-muted)' }}>
                      <span>{name} × {qty}</span>
                      <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>{formatPrice(price * qty)}</span>
                    </div>
                  )
                })}
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button onClick={() => setStep(1)} className="btn-outline" style={{ flex: 1, justifyContent: 'center' }}>← Back</button>
                <button onClick={handlePlaceOrder} disabled={orderMutation.isPending} className="btn-primary" style={{ flex: 2, justifyContent: 'center' }}>
                  <CreditCard size={16} /> {orderMutation.isPending ? 'Placing…' : 'Place Order'}
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Right – summary */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h2 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-text)', marginBottom: '1.25rem' }}>Order Summary</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: 'var(--color-muted)' }}>
              <span>Subtotal</span><span style={{ color: 'var(--color-text)' }}>{formatPrice(total)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: 'var(--color-muted)' }}>
              <span>Delivery</span>
              <span style={{ color: deliveryFee === 0 ? '#10b981' : 'var(--color-text)' }}>{deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}</span>
            </div>
          </div>
          <hr className="divider" style={{ margin: '0 0 1rem' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem' }}>
            <span>Total</span>
            <span style={{ color: '#6366f1' }}>{formatPrice(grandTotal)}</span>
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--color-muted)', marginTop: '1rem' }}>🔒 Payments are 100% secure and encrypted.</p>
        </div>
      </div>
    </div>
  )
}
