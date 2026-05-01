import { useState, useMemo, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Star, ArrowLeft, Package, Tag, Layers, CheckCircle, XCircle, ShieldCheck, Truck, RefreshCcw } from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import { getProductById, getAllProducts } from '../services/api/productService'
import { useCart } from '../hooks/useCart'
import { useWishlist } from '../hooks/useWishlist'
import { selectIsAuthenticated } from '../store/slices/authSlice'
import { formatPrice, discountedPrice, truncate } from '../utils/helpers'
import { TextSkeleton } from '../components/Skeleton'
import ErrorState from '../components/ErrorState'
import toast from 'react-hot-toast'
import { getProductImage } from '../utils/imageHelpers'

export default function ProductDetailPage() {
  const { id }          = useParams()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const { addToCart, addingToCart } = useCart()
  const { wishlistProducts, addToWishlist, removeFromWishlist } = useWishlist()
  
  const inWishlist = useMemo(() => wishlistProducts.some(p => p._id === id), [wishlistProducts, id])

  const [selectedImg, setSelectedImg] = useState(0)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    window.scrollTo(0, 0)
    setSelectedImg(0)
    setQty(1)
  }, [id])

  // ── Product Query ───────────────────────────────────────────────────────────
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['product', id],
    queryFn:  async () => { const r = await getProductById(id); return r.data },
    enabled:  !!id,
  })

  // ── All Products (for Related) ──────────────────────────────────────────────
  const { data: allData } = useQuery({
    queryKey: ['products'],
    queryFn:  async () => { const r = await getAllProducts(); return r.data },
  })

  const product = data?.product || data
  const allProducts = allData?.products || allData || []
  
  const relatedProducts = useMemo(() => {
    if (!product || !product._id) return []
    return allProducts
      .filter(p => p && p.category === product.category && p._id !== id)
      .slice(0, 4)
  }, [allProducts, product, id])

  if (isError || (!isLoading && !product)) return (
    <div className="container-custom" style={{ padding: '3rem 1.5rem' }}>
      <ErrorState message="Product not found." onRetry={refetch} />
    </div>
  )

  const netPrice = product ? discountedPrice(product.price || 0, product.discount || 0) : 0
  const imageSet = getProductImage(product)
  const images   = product?.images?.length ? product.images : [imageSet.primary]

  const handleAddToCart = () => {
    if (!isAuthenticated) { toast.error('Please login to add to cart'); return }
    addToCart({ productId: id, quantity: qty })
  }

  const handleWishlistToggle = () => {
    if (!isAuthenticated) { toast.error('Please login'); return }
    if (inWishlist) { removeFromWishlist(id) }
    else            { addToWishlist({ productId: id }) }
  }

  return (
    <div className="container-custom" style={{ padding: '2.5rem 1.5rem' }}>
      <Link to="/products" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-muted)', textDecoration: 'none', fontSize: '0.875rem', marginBottom: '2rem' }}>
        <ArrowLeft size={15} /> Back to Products
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
        {/* Gallery */}
        <div>
          {isLoading ? <div className="skeleton" style={{ height: '380px', borderRadius: '16px' }} /> : (
            <>
              <motion.div key={selectedImg} initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ borderRadius: '16px', overflow: 'hidden', background: 'var(--color-surface)', border: '1px solid var(--color-border)', height: '400px' }}>
                <img src={images[selectedImg]} alt={product?.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => { e.currentTarget.src = images[0] }} />
              </motion.div>
              {images.length > 1 && (
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                  {images.map((img, i) => (
                    <button key={i} onClick={() => setSelectedImg(i)} style={{ width: '64px', height: '64px', borderRadius: '10px', overflow: 'hidden', border: `2px solid ${i === selectedImg ? '#6366f1' : 'var(--color-border)'}`, background: 'var(--color-surface)', cursor: 'pointer', flexShrink: 0 }}>
                      <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Info */}
        <div>
          {isLoading ? <TextSkeleton lines={8} /> : product ? (
            <>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                <span className="badge badge-primary">{product.brand}</span>
                <span className="badge badge-primary">{product.category}</span>
                {product.isNewproduct && <span className="badge badge-success">New Arrival</span>}
              </div>

              <h1 style={{ fontWeight: 800, fontSize: '2rem', color: 'var(--color-text)', marginBottom: '0.75rem', lineHeight: 1.2 }}>{product.name}</h1>
              
              <div style={{ display: 'flex', gap: '4px', marginBottom: '1rem', alignItems: 'center' }}>
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill={i < 4 ? '#fbbf24' : 'none'} color={i < 4 ? '#fbbf24' : 'var(--color-border)'} />)}
                <span style={{ marginLeft: '0.4rem', color: 'var(--color-muted)', fontSize: '0.85rem' }}>(4.2) · 84 Reviews</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <span className="price-tag" style={{ fontSize: '2.25rem' }}>{formatPrice(netPrice)}</span>
                {product.discount > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="price-original" style={{ fontSize: '1.1rem' }}>{formatPrice(product.price)}</span>
                    <span className="badge badge-danger">-{product.discount}%</span>
                  </div>
                )}
              </div>

              <div style={{ marginBottom: '2rem' }}>
                 <p style={{ color: 'var(--color-muted)', fontSize: '0.95rem', lineHeight: 1.7 }}>{product.description}</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                    <Truck size={16} color="#6366f1" /> <span>Free Shipping</span>
                 </div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                    <RefreshCcw size={16} color="#6366f1" /> <span>30 Days Return</span>
                 </div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                    <ShieldCheck size={16} color="#6366f1" /> <span>2 Year Warranty</span>
                 </div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                    {product.stock > 0 ? <CheckCircle size={16} color="#10b981" /> : <XCircle size={16} color="#ef4444" />}
                    <span style={{ color: product.stock > 0 ? '#10b981' : '#ef4444' }}>{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
                 </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-surface-2)', padding: '0.25rem', borderRadius: '12px' }}>
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="qty-btn" style={{ border: 'none' }}>−</button>
                  <span style={{ minWidth: '2.5rem', textAlign: 'center', fontWeight: 700 }}>{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="qty-btn" style={{ border: 'none' }}>+</button>
                </div>
                <button onClick={handleAddToCart} disabled={addingToCart || product.stock === 0} className="btn-primary" style={{ flex: 1, height: '3rem', justifyContent: 'center' }}>
                  <ShoppingCart size={18} /> Add to Cart
                </button>
                <button onClick={handleWishlistToggle} style={{ width: '3rem', height: '3rem', borderRadius: '12px', border: '1px solid var(--color-border)', background: inWishlist ? 'rgba(239,68,68,0.1)' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                  <Heart size={20} fill={inWishlist ? '#ef4444' : 'none'} color={inWishlist ? '#ef4444' : 'var(--color-muted)'} />
                </button>
              </div>
            </>
          ) : null}
        </div>
      </div>

      {/* ── Related Products ─────────────────────────────────────────────── */}
      {relatedProducts.length > 0 && (
        <div style={{ marginBottom: '4rem' }}>
          <h2 className="section-heading" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Related Products</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {relatedProducts.map(p => (
              <Link key={p._id} to={`/products/${p._id}`} style={{ textDecoration: 'none' }}>
                <div className="product-card">
                  <div style={{ height: '220px', overflow: 'hidden' }}>
                    <img src={p.images?.[0]} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={p.name} />
                  </div>
                  <div style={{ padding: '1rem' }}>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--color-text)', marginBottom: '0.5rem' }}>{truncate(p.name, 40)}</h3>
                    <p style={{ color: '#6366f1', fontWeight: 700 }}>{formatPrice(discountedPrice(p.price, p.discount))}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* ── Reviews (Mock) ────────────────────────────────────────────────── */}
      <div>
        <h2 className="section-heading" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Customer Reviews</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {[
            { name: 'Alex Johnson', date: '2 days ago', rating: 5, comment: 'Exceptional quality and fast shipping. Highly recommend this product!' },
            { name: 'Sarah Miller', date: '1 week ago', rating: 4, comment: 'Great product, looks exactly like the pictures. Very happy with my purchase.' },
          ].map((r, i) => (
            <div key={i} className="glass-card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontWeight: 600 }}>{r.name}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>{r.date}</span>
              </div>
              <div style={{ display: 'flex', gap: '2px', marginBottom: '0.75rem' }}>
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} size={14} fill={j < r.rating ? '#fbbf24' : 'none'} color={j < r.rating ? '#fbbf24' : 'var(--color-border)'} />)}
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>{r.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
