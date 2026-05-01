import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { selectWishlistItems } from '../store/slices/wishlistSlice'
import { getAllProducts } from '../services/api/productService'
import { useCart } from '../hooks/useCart'
import { useWishlist } from '../hooks/useWishlist'
import { formatPrice, discountedPrice, truncate } from '../utils/helpers'
import EmptyState from '../components/EmptyState'
import { getProductImage } from '../utils/imageHelpers'

export default function WishlistPage() {
  const { wishlistProducts, isLoading, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  const wishlist = wishlistProducts

  return (
    <div className="container-custom py-16 md:py-24 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-[var(--color-text)] tracking-tight mb-2">
            My Wishlist
          </h1>
          <p className="text-slate-500 font-medium text-lg">
            {wishlist.length} saved {wishlist.length === 1 ? 'item' : 'items'}
          </p>
        </div>
        {wishlist.length > 0 && (
          <Link to="/cart" className="group mt-6 md:mt-0 flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark transition-colors">
            View Shopping Cart
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="mt-20">
          <EmptyState 
            icon={Heart} 
            title="Your wishlist is empty"
            message="Save products you love and come back to them later."
            ctaText="Browse Products" 
            ctaTo="/products" 
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence>
            {wishlist.map((product) => {
              if (!product || !product._id) return null
              const netPrice = discountedPrice(product.price || 0, product.discount || 0)
              const placeholder = getProductImage(product)
              const imgSrc = product.images?.[0] || placeholder

              return (
                <motion.div 
                  key={product._id} 
                  layout
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="group bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] overflow-hidden transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
                    <Link to={`/products/${product._id}`} className="block w-full h-full">
                      <img 
                        src={imgSrc} 
                        alt={product.name} 
                        onError={(e) => { 
                          if (e.currentTarget.src !== placeholder) {
                            e.currentTarget.src = placeholder
                          }
                        }}
                        className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-700 ease-in-out"
                      />
                    </Link>
                    
                    {/* Floating Actions */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                      <button 
                        onClick={() => removeFromWishlist(product._id)}
                        className="w-10 h-10 rounded-full bg-red-50 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center shadow-md transition-colors duration-300"
                        title="Remove from wishlist"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {/* Stock Badge */}
                    {product.stock === 0 && (
                      <div className="absolute top-4 left-4 px-3 py-1 bg-black/80 backdrop-blur-md rounded-full text-white text-xs font-bold tracking-wide uppercase">
                        Out of Stock
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                          {product.brand}
                        </p>
                        <Link to={`/products/${product._id}`}>
                          <h3 className="font-bold text-lg text-slate-800 leading-tight hover:text-primary transition-colors line-clamp-1">
                            {product.name}
                          </h3>
                        </Link>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-6 mt-3">
                      <span className="text-xl font-black text-primary">
                        {formatPrice(netPrice)}
                      </span>
                      {product.discount > 0 && (
                        <span className="text-sm font-medium text-slate-400 line-through decoration-slate-300">
                          {formatPrice(product.price)}
                        </span>
                      )}
                    </div>
                    
                    <button 
                      onClick={() => addToCart({ productId: product._id, quantity: 1 })}
                      disabled={product.stock === 0}
                      className="w-full btn-primary py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed group/btn overflow-hidden relative"
                    >
                      <span className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></span>
                      <ShoppingCart size={16} className="relative z-10" /> 
                      <span className="relative z-10">{product.stock === 0 ? 'Out of Stock' : 'Move to Cart'}</span>
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
