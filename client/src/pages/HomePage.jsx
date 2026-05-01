import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { ChevronRight, Zap, Shield, Truck, RotateCcw, ArrowRight, Star, TrendingUp, Sparkles, Send } from 'lucide-react'
import { getAllProducts } from '../services/api/productService'
import { useSelector } from 'react-redux'
import { selectIsAuthenticated } from '../store/slices/authSlice'
import ProductCard from '../components/ProductCard'
import { ProductCardSkeleton } from '../components/Skeleton'

// Asset imports
import electronicsImg from '../assets/categories/electronics.png'
import fashionImg from '../assets/categories/fashion.png'
import homeImg from '../assets/categories/home.png'
import booksImg from '../assets/categories/books.png'
import beautyImg from '../assets/categories/beauty.png'
import sportsImg from '../assets/categories/sports.png'

const heroSlides = [
  {
    id: 1,
    headline: 'Elevate Your Everyday',
    sub: 'Experience the pinnacle of design and functionality with our curated premium collection.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070',
    badge: 'NEW COLLECTION 2026',
    cta: 'Explore Now',
  },
  {
    id: 2,
    headline: 'Future of Technology',
    sub: 'Stay ahead of the curve with cutting-edge gadgets and innovative electronics.',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=2070',
    badge: 'TECH EXCLUSIVE',
    cta: 'Shop Tech',
  },
  {
    id: 3,
    headline: 'Timeless Aesthetics',
    sub: 'Transform your living space with minimalist decor and sophisticated home essentials.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000',
    badge: 'HOME REVIVAL',
    cta: 'View Decor',
  },
]

const CATEGORIES = [
  { name: 'Electronics', img: electronicsImg, color: '#6366f1' },
  { name: 'Fashion',     img: fashionImg,     color: '#ec4899' },
  { name: 'Home',        img: homeImg,        color: '#10b981' },
  { name: 'Books',       img: booksImg,       color: '#f59e0b' },
  { name: 'Beauty',      img: beautyImg,      color: '#8b5cf6' },
  { name: 'Sports',      img: sportsImg,      color: '#ef4444' },
]

const FEATURES = [
  { icon: <Truck size={24} />,     title: 'Global Delivery', desc: 'Seamless shipping worldwide' },
  { icon: <Shield size={24} />,    title: 'Secure Vault',   desc: 'Military-grade encryption' },
  { icon: <RotateCcw size={24} />, title: 'Prime Returns',   desc: 'Hassle-free 30-day window' },
  { icon: <Zap size={24} />,       title: 'Flash Priority', desc: 'Next-day delivery available' },
]

export default function HomePage() {
  const [slide, setSlide] = useState(0)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const scrollRef = useRef(null)
  
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 500], [0, 200])
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0])

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 5000)
    return () => clearInterval(t)
  }, [])

  const { data: productsData, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn:  async () => { const r = await getAllProducts(); return r.data },
  })

  const products    = productsData?.products || productsData || []
  const featured    = products.slice(0, 8)
  const trending    = products.slice(4, 12)
  const current     = heroSlides[slide]

  return (
    <div className="overflow-hidden">
      {/* ── Progress Bar ────────────────────────────────────────────────── */}
      <motion.div 
        className="scroll-progress-bar" 
        style={{ scaleX: useTransform(scrollY, [0, 1000], [0, 1]), position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, originX: 0 }} 
      />

      {/* ── Hero Section ────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
        {/* Background Images */}
        <AnimatePresence mode="wait">
          <motion.img
            key={`img-${slide}`}
            src={current.image}
            alt="Hero background"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-0" />

        <div className="container-custom relative z-10 py-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="max-w-3xl"
            >
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold tracking-[0.2em] text-white mb-6"
              >
                {current.badge}
              </motion.span>
              
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white leading-[1.05] mb-8">
                {current.headline.split(' ').map((word, i) => (
                  <span key={i} className="inline-block mr-4">
                    {word === 'Premium' || word === 'Technology' || word === 'Aesthetics' ? (
                      <span className="text-primary-gradient">{word}</span>
                    ) : word}
                  </span>
                ))}
              </h1>

              <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-xl leading-relaxed">
                {current.sub}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/products" className="btn-primary group">
                  {current.cta} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                {!isAuthenticated && (
                  <Link to="/register" className="btn-outline border-white/20 hover:border-white/40 text-white">
                    Join the Club
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`h-1 rounded-full transition-all duration-500 ${i === slide ? 'w-12 bg-primary' : 'w-4 bg-white/20'}`}
            />
          ))}
        </div>
      </section>

      {/* ── Trust Indicators ────────────────────────────────────────────── */}
      <section className="bg-surface border-y border-border py-12">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {FEATURES.map((f, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[var(--color-text)]">{f.title}</h4>
                  <p className="text-xs text-slate-500">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories Section ──────────────────────────────────────────── */}
      <section className="section-padding bg-bg">
        <div className="container-custom">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-primary text-xs font-bold tracking-widest uppercase mb-2 block">Curation</span>
              <h2 className="text-4xl font-bold text-[var(--color-text)]">Shop by Category</h2>
            </div>
            <Link to="/products" className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              View All <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link to={`/products?category=${cat.name}`} className="group block relative overflow-hidden rounded-2xl aspect-[4/5]">
                  <img 
                    src={cat.img} 
                    alt={cat.name} 
                    className="absolute inset-0 w-100 h-100 object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white font-bold text-lg mb-1">{cat.name}</p>
                    <div className="h-0.5 w-0 group-hover:w-full bg-primary transition-all duration-300" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trending Section ────────────────────────────────────────────── */}
      <section className="section-padding bg-surface/30">
        <div className="container-custom">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 rounded-lg bg-orange-500/20 text-orange-500">
              <TrendingUp size={20} />
            </div>
            <h2 className="text-3xl font-bold text-[var(--color-text)]">Trending Now</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading 
              ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : trending.map((p, i) => (
                  <motion.div
                    key={p._id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <ProductCard product={p} />
                  </motion.div>
                ))
            }
          </div>
        </div>
      </section>

      {/* ── Promotional Banner ──────────────────────────────────────────── */}
      <section className="container-custom my-20">
        <div className="group relative rounded-[2.5rem] overflow-hidden p-12 md:p-24 shadow-2xl transition-all duration-500 hover:shadow-[0_20px_50px_rgba(79,70,229,0.2)] hover:-translate-y-2">
          {/* Background Image */}
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070" 
            alt="Promotional Sale" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Gradient & Glass Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
          
          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="text-yellow-400" size={24} />
              <span className="text-white/90 font-bold tracking-[0.2em] text-sm uppercase">Exclusive Offer</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1]">
              Redefine Your <br /> <span className="text-primary-gradient">Style.</span>
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-md leading-relaxed">
              Elevate your wardrobe with our premium collection. Get an extra 20% off today using code <span className="text-white font-mono bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg">STYLE20</span>
            </p>
            <Link to="/products" className="btn-primary bg-white text-black hover:bg-white/90 shadow-[0_8px_30px_rgba(255,255,255,0.3)] border-none">
              Shop The Collection <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured Showcase ───────────────────────────────────────────── */}
      <section className="section-padding bg-bg">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-[var(--color-text)] mb-4">Our Masterpieces</h2>
            <p className="text-slate-400">Hand-selected by our experts for quality, durability, and style.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {isLoading
              ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : featured.map((p) => <ProductCard key={p._id} product={p} />)
            }
          </div>
        </div>
      </section>

      {/* ── Newsletter Section ──────────────────────────────────────────── */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-[#475569] to-[#0f172a] p-12 md:p-24 shadow-2xl">
            {/* Abstract Background Shapes */}
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/10 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-black/10 blur-3xl rounded-full pointer-events-none" />
            
            <div className="relative z-10 max-w-2xl mx-auto text-center">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-black tracking-[0.2em] text-white mb-6 uppercase">
                VIP Newsletter
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                Join the Inner Circle.
              </h2>
              <p className="text-white/80 text-lg mb-10 leading-relaxed">
                Subscribe to receive early access to new drops, exclusive offers, and weekly style inspiration directly to your inbox.
              </p>
              
              <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto bg-white p-2 rounded-2xl shadow-lg">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="flex-grow bg-transparent border-none outline-none px-6 text-black placeholder:text-gray-400 font-medium"
                  required
                />
                <button type="button" className="btn-primary whitespace-nowrap shadow-none m-0 hover:-translate-y-0">
                  Subscribe <Send size={18} />
                </button>
              </form>
              <p className="mt-8 text-xs text-white/60 font-medium">
                By subscribing, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
