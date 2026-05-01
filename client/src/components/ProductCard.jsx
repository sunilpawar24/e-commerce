import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Heart, Star, Eye } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSelector } from 'react-redux'
import { useCart } from '../hooks/useCart'
import { useWishlist } from '../hooks/useWishlist'
import { selectIsAuthenticated } from '../store/slices/authSlice'
import { formatPrice, discountedPrice, truncate } from '../utils/helpers'
import toast from 'react-hot-toast'
import { getProductImage } from '../utils/imageHelpers'

export default function ProductCard({ product }) {
  const { addToCart, addingToCart } = useCart()
  const { wishlistProducts = [], addToWishlist, removeFromWishlist } = useWishlist()
  const isAuthenticated = useSelector(selectIsAuthenticated)

  if (!product || !product._id) return null

  const imageSet = getProductImage(product)
  const [currentImg, setCurrentImg] = useState(product.images?.[0] || imageSet.primary)

  const handleImgError = () => {
    if (currentImg !== imageSet.fallback) {
      setCurrentImg(imageSet.fallback)
    }
  }

  const inWishlist = wishlistProducts?.some(p => p?._id === product?._id)
  const netPrice = discountedPrice(product.price || 0, product.discount || 0)

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isAuthenticated) { toast.error('Please login to add to cart'); return }
    addToCart({ productId: product._id, quantity: 1 })
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isAuthenticated) { toast.error('Please login'); return }
    if (inWishlist) { removeFromWishlist(product._id) }
    else            { addToWishlist({ productId: product._id }) }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group"
    >
      <Link to={`/products/${product._id}`} className="block product-card">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-surface-2">
          <motion.img 
            src={currentImg} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={handleImgError}
          />
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
             <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); /* Open quick view logic */ }}
              className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-lg"
            >
              <Eye size={18} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleAddToCart}
              disabled={addingToCart || product.stock === 0}
              className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg disabled:opacity-50"
            >
              <ShoppingCart size={18} />
            </motion.button>
          </div>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
            {product.discount > 0 && (
              <span className="px-2 py-1 rounded-md bg-danger text-white text-[10px] font-black uppercase tracking-tighter">
                {product.discount}% OFF
              </span>
            )}
            {product.isNewproduct && (
              <span className="px-2 py-1 rounded-md bg-primary text-white text-[10px] font-black uppercase tracking-tighter">
                New
              </span>
            )}
          </div>

          {/* Wishlist button */}
          <button 
            onClick={handleWishlist}
            className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
              inWishlist ? 'bg-danger text-white' : 'bg-black/20 backdrop-blur-md text-white/70 hover:bg-white hover:text-danger'
            }`}
          >
            <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Info */}
        <div className="p-3 sm:p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
              {product.brand || 'Premium'}
            </span>
            <div className="flex items-center gap-1">
              <Star size={10} className="text-yellow-500 fill-yellow-500" />
              <span className="text-[10px] font-bold text-slate-400">4.8</span>
            </div>
          </div>

          <h3 className="text-[var(--color-text)] font-bold text-sm mb-3 line-clamp-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          <div className="flex items-end justify-between">
            <div className="flex flex-col">
              {product.discount > 0 && (
                <span className="text-[10px] text-slate-500 line-through">
                  {formatPrice(product.price)}
                </span>
              )}
              <span className="text-base sm:text-lg font-black text-[var(--color-text)]">
                {formatPrice(netPrice)}
              </span>
            </div>
            
            {product.stock <= 5 && product.stock > 0 && (
              <span className="text-[10px] font-bold text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded">
                Only {product.stock} left
              </span>
            )}
            {product.stock === 0 && (
              <span className="text-[10px] font-bold text-slate-500 bg-slate-500/10 px-2 py-0.5 rounded">
                Sold Out
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
