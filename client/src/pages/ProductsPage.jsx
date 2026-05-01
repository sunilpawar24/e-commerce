import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X, ChevronDown, ShoppingBag, Search, LayoutGrid } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { getAllProducts } from '../services/api/productService'
import ProductCard from '../components/ProductCard'
import { ProductCardSkeleton } from '../components/Skeleton'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import { useDebounce } from '../hooks/useDebounce'

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Books', 'Beauty', 'Home', 'Sports', 'Grocery', 'Toys']
const SORT_OPTIONS = [
  { value: 'default',   label: 'Default'           },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc',label: 'Price: High → Low' },
  { value: 'name-asc',  label: 'Name A–Z'          },
]

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [search,   setSearch]   = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState(searchParams.get('category') || 'All')
  const [sort,     setSort]     = useState('default')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [page, setPage] = useState(1)
  const PER_PAGE = 12

  const debouncedSearch = useDebounce(search, 400)

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['products'],
    queryFn:  async () => { const r = await getAllProducts(); return r.data },
  })

  const allProducts = data?.products || data || []

  const filtered = useMemo(() => {
    let list = [...allProducts]
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase()
      list = list.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
      )
    }
    if (category && category !== 'All') {
      list = list.filter((p) => p.category.toLowerCase() === category.toLowerCase())
    }
    if (minPrice) list = list.filter((p) => p.price >= Number(minPrice))
    if (maxPrice) list = list.filter((p) => p.price <= Number(maxPrice))

    switch (sort) {
      case 'price-asc':  list.sort((a, b) => a.price - b.price);    break
      case 'price-desc': list.sort((a, b) => b.price - a.price);    break
      case 'name-asc':   list.sort((a, b) => a.name.localeCompare(b.name)); break
    }
    return list
  }, [allProducts, debouncedSearch, category, minPrice, maxPrice, sort])

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const clearFilters = () => {
    setSearch(''); setCategory('All'); setMinPrice(''); setMaxPrice(''); setSort('default'); setPage(1)
    setSearchParams({})
  }

  const hasFilters = search || category !== 'All' || minPrice || maxPrice || sort !== 'default'

  return (
    <div className="section-padding">
      <div className="container-custom">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-primary text-xs font-black tracking-[0.2em] uppercase mb-2 block"
            >
              Collection
            </motion.span>
            <h1 className="text-4xl md:text-5xl font-black text-[var(--color-text)]">
              Shop All <span className="text-primary-gradient">Products</span>
            </h1>
          </div>
          <p className="text-slate-500 font-medium">
            {isLoading ? 'Scanning inventory...' : `${filtered.length} curated items available`}
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col gap-6 mb-12">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-grow">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text" 
                value={search} 
                onChange={(e) => { setSearch(e.target.value); setPage(1) }}
                placeholder="Search by name, brand, or category..."
                className="form-input pl-12 bg-surface/50 border-border/50"
              />
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                <select 
                  value={sort} 
                  onChange={(e) => { setSort(e.target.value); setPage(1) }}
                  className="form-input pr-10 appearance-none bg-surface/50 border-border/50 min-w-[180px]"
                >
                  {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>

              <button 
                onClick={() => setFiltersOpen(!filtersOpen)}
                className={`btn-outline gap-2 ${filtersOpen ? 'bg-primary/10 border-primary text-primary' : ''}`}
              >
                <SlidersHorizontal size={16} /> Filters {hasFilters && <span className="w-2 h-2 rounded-full bg-primary" />}
              </button>
              
              {hasFilters && (
                <button onClick={clearFilters} className="p-3 rounded-xl bg-danger/10 text-danger hover:bg-danger/20 transition-all">
                  <X size={18} />
                </button>
              )}
            </div>
          </div>

          <AnimatePresence>
            {filtersOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }} 
                animate={{ height: 'auto', opacity: 1 }} 
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="glass-card p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 mb-3 block">Price Range (₹)</label>
                    <div className="flex items-center gap-3">
                      <input type="number" value={minPrice} onChange={(e) => { setMinPrice(e.target.value); setPage(1) }}
                        placeholder="Min" className="form-input text-sm" min="0" />
                      <div className="h-px w-4 bg-border" />
                      <input type="number" value={maxPrice} onChange={(e) => { setMaxPrice(e.target.value); setPage(1) }}
                        placeholder="Max" className="form-input text-sm" min="0" />
                    </div>
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 mb-3 block">Quick Categories</label>
                    <div className="flex flex-wrap gap-2">
                      {CATEGORIES.map((c) => (
                        <button key={c} onClick={() => { setCategory(c); setPage(1) }}
                          className={`px-4 py-2 rounded-lg text-xs font-bold transition-all border ${
                            category === c ? 'bg-primary border-primary text-white' : 'bg-surface-2 border-border text-slate-400 hover:border-slate-500'
                          }`}>
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Product Grid */}
        {isError && <ErrorState message="Failed to load collection." onRetry={refetch} />}

        {!isError && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
            {isLoading
              ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : paginated.map((p) => <ProductCard key={p._id} product={p} />)
            }
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && filtered.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-20 text-center"
          >
            <div className="w-20 h-20 bg-surface-2 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-500">
              <ShoppingBag size={32} />
            </div>
            <h2 className="text-2xl font-bold text-[var(--color-text)] mb-2">No items match your quest</h2>
            <p className="text-slate-500 mb-8 max-w-sm mx-auto">Try refining your filters or search terms to discover hidden gems.</p>
            <button onClick={clearFilters} className="btn-primary">Reset All Filters</button>
          </motion.div>
        )}

        {/* Pagination Section */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <button 
              onClick={() => { setPage((p) => Math.max(1, p - 1)); window.scrollTo(0, 0) }} 
              disabled={page === 1}
              className="p-3 rounded-xl bg-surface-2 border border-border text-slate-400 disabled:opacity-30 hover:border-primary/50 transition-all"
            >
              <ChevronDown className="rotate-90" size={18} />
            </button>
            
            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button key={p} onClick={() => { setPage(p); window.scrollTo(0, 0) }}
                  className={`w-10 h-10 rounded-xl font-bold text-sm transition-all ${
                    p === page ? 'bg-primary text-white shadow-primary' : 'bg-surface-2 text-slate-500 hover:text-[var(--color-text)]'
                  }`}>
                  {p}
                </button>
              ))}
            </div>

            <button 
              onClick={() => { setPage((p) => Math.min(totalPages, p + 1)); window.scrollTo(0, 0) }} 
              disabled={page === totalPages}
              className="p-3 rounded-xl bg-surface-2 border border-border text-slate-400 disabled:opacity-30 hover:border-primary/50 transition-all"
            >
              <ChevronDown className="-rotate-90" size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
