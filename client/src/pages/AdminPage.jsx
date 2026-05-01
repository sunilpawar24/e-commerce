import { useState, useMemo, useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Edit3, Users, Package, X, Check, BarChart3, TrendingUp, AlertTriangle, LayoutDashboard, ShoppingBag, Settings, LogOut, ChevronRight, Download, Search, Filter, MoreVertical, ArrowUpRight, ArrowDownRight, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'
import { getAllProducts, createProduct, deleteProduct, updateProduct, updateStock } from '../services/api/productService'
import { getAllUsers, deleteUser, updateUserRole, getAllOrders, updateOrderStatus } from '../services/api/adminService'
import { formatPrice } from '../utils/helpers'
import { TableRowSkeleton } from '../components/Skeleton'

export default function AdminPage() {
  const [tab,        setTab]        = useState('dashboard')
  const [showForm,   setShowForm]   = useState(false)
  const [editItem,   setEditItem]   = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const qc = useQueryClient()

  // ── Queries ─────────────────────────────────────────────────────────────────
  const { data: pData, isLoading: pLoading } = useQuery({
    queryKey: ['products'],
    queryFn:  async () => { const r = await getAllProducts(); return r.data },
  })
  const { data: uData, isLoading: uLoading } = useQuery({
    queryKey: ['admin-users'],
    queryFn:  async () => { const r = await getAllUsers(); return r.data },
  })
  const { data: oData, isLoading: oLoading } = useQuery({
    queryKey: ['admin-orders'],
    queryFn:  async () => { const r = await getAllOrders(); return r.data },
  })

  const products = pData?.products || pData || []
  const users    = uData?.users    || uData || []
  const orders   = oData?.orders   || oData || []

  // ── Stats ───────────────────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const totalSales = orders.filter(o => o.status === 'confrom').reduce((acc, o) => acc + (o.totalbill || 0), 0)
    const lowStock = products.filter(p => p.stock < 10).length
    const pendingOrders = orders.filter(o => o.status === 'pending').length
    const totalCustomers = users.filter(u => u.role === 'user').length
    return { totalSales, lowStock, pendingOrders, totalCustomers }
  }, [products, orders, users])

  // ── Mutations ───────────────────────────────────────────────────────────────
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  useEffect(() => {
    if (editItem) reset(editItem)
    else reset({})
  }, [editItem, reset])

  const createMutation = useMutation({
    mutationFn: createProduct,
    onSuccess: () => { toast.success('Product created!'); qc.invalidateQueries({ queryKey: ['products'] }); setShowForm(false) },
    onError: (e) => toast.error(e?.response?.data?.message || 'Failed'),
  })
  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => updateProduct(id, data),
    onSuccess: () => { toast.success('Product updated!'); qc.invalidateQueries({ queryKey: ['products'] }); setShowForm(false); setEditItem(null) },
    onError: (e) => toast.error(e?.response?.data?.message || 'Failed'),
  })
  const stockMutation = useMutation({
    mutationFn: ({ id, stock }) => updateStock(id, { stock }),
    onSuccess: () => { toast.success('Stock updated'); qc.invalidateQueries({ queryKey: ['products'] }) },
  })
  const deleteProdMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => { toast.success('Product deleted'); qc.invalidateQueries({ queryKey: ['products'] }) },
  })
  const deleteUserMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => { toast.success('User deleted'); qc.invalidateQueries({ queryKey: ['admin-users'] }) },
  })
  const roleChangeMutation = useMutation({
    mutationFn: ({ id, role }) => updateUserRole(id, { role }),
    onSuccess: () => { toast.success('Role updated'); qc.invalidateQueries({ queryKey: ['admin-users'] }) },
  })
  const orderStatusMutation = useMutation({
    mutationFn: ({ id, status }) => updateOrderStatus(id, { status }),
    onSuccess: () => { toast.success('Order status updated'); qc.invalidateQueries({ queryKey: ['admin-orders'] }) },
  })

  const onSubmit = (data) => {
    // Convert comma-separated images to array
    const payload = {
      ...data,
      images: typeof data.images === 'string' ? data.images.split(',').map(s => s.trim()).filter(s => s) : data.images
    }
    
    if (editItem) updateMutation.mutate({ id: editItem._id, data: payload })
    else createMutation.mutate(payload)
  }

  const navItems = [
    { id: 'dashboard', label: 'Overview',  icon: <LayoutDashboard size={18} /> },
    { id: 'products',  label: 'Products',  icon: <Package size={18} /> },
    { id: 'orders',    label: 'Orders',    icon: <ShoppingBag size={18} /> },
    { id: 'users',     label: 'Customers', icon: <Users size={18} /> },
    { id: 'settings',  label: 'Settings',  icon: <Settings size={18} /> },
  ]

  return (
    <div className="min-h-screen bg-bg flex font-inter">
      {/* Sidebar */}
      <aside className="w-72 border-r border-border bg-surface hidden lg:flex flex-col sticky top-0 h-screen shadow-sm z-50">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg shadow-primary/20">
              <BarChart3 size={20} color="white" />
            </div>
            <div>
              <span className="font-black text-xl text-text tracking-tighter block leading-none">ADMIN<span className="text-primary">CORE</span></span>
              <span className="text-[10px] font-bold text-muted uppercase tracking-[0.2em]">Management Suite</span>
            </div>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 ${
                  tab === item.id 
                    ? 'bg-primary text-white shadow-lg shadow-primary/25 translate-x-2' 
                    : 'text-muted hover:text-text hover:bg-surface-2'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-border bg-surface-2/50">
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-surface border border-border mb-4 shadow-sm group">
             <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-black transition-transform group-hover:scale-110">AD</div>
             <div className="min-w-0">
                <p className="text-sm font-black text-text truncate">Administrator</p>
                <p className="text-[10px] font-bold text-muted uppercase tracking-wider">System Root</p>
             </div>
          </div>
          <button className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold text-danger hover:bg-danger/10 rounded-xl transition-all border border-transparent hover:border-danger/20">
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        {/* Header */}
        <header className="h-24 border-b border-border bg-surface/80 backdrop-blur-xl flex items-center justify-between px-10 sticky top-0 z-40 shadow-sm">
          <div className="flex items-center gap-6">
            <h2 className="text-2xl font-black text-text capitalize tracking-tight">{tab}</h2>
            <div className="h-6 w-px bg-border" />
            <div className="flex items-center gap-2 text-xs text-muted font-bold tracking-wide">
              <span className="hover:text-primary cursor-pointer transition-colors">Admin</span>
              <ChevronRight size={14} className="text-border" />
              <span className="text-text">{tab}</span>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="relative hidden md:block">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input 
                type="text" 
                placeholder="Search analytics, products, users..." 
                className="bg-surface-2 border border-border rounded-2xl py-3 pl-12 pr-6 text-sm text-text focus:border-primary focus:bg-surface outline-none transition-all w-80 shadow-inner"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="p-3 rounded-2xl bg-surface border border-border text-muted hover:text-primary hover:border-primary hover:bg-primary/5 transition-all shadow-sm active:scale-95">
              <Download size={20} />
            </button>
            <button className="p-3 rounded-2xl bg-primary text-white shadow-lg shadow-primary/20 hover:-translate-y-1 transition-all active:scale-95">
              <RefreshCw size={20} />
            </button>
          </div>
        </header>

        <div className="p-10 max-w-[1600px] mx-auto">
          <AnimatePresence mode="wait">
            {/* Dashboard */}
            {tab === 'dashboard' && (
              <motion.div 
                key="dash" 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -20 }} 
                className="space-y-10"
              >
                {/* Welcome Message */}
                <div>
                  <h1 className="text-3xl font-black text-text mb-2">Welcome Back, Admin</h1>
                  <p className="text-muted font-medium">Here's what's happening with your store today.</p>
                </div>

                {/* Stat Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[
                    { label: 'Total Revenue', value: formatPrice(stats.totalSales), icon: <TrendingUp size={24} />, color: 'primary', trend: '+12.5%', sub: 'from last month' },
                    { label: 'Active Customers', value: stats.totalCustomers, icon: <Users size={24} />, color: 'emerald', trend: '+5.2%', sub: 'growth this week' },
                    { label: 'Pending Orders', value: stats.pendingOrders, icon: <ShoppingBag size={24} />, color: 'amber', trend: '-2.4%', sub: 'since yesterday' },
                    { label: 'Low Stock Items', value: stats.lowStock, icon: <AlertTriangle size={24} />, color: 'rose', trend: 'CRITICAL', sub: 'needs attention' },
                  ].map((s, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="glass-card p-8 group relative overflow-hidden"
                    >
                      <div className={`absolute top-0 right-0 w-32 h-32 bg-${s.color}-500/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-${s.color}-500/10 transition-all duration-500`} />
                      <div className="flex items-center justify-between mb-6">
                        <div className={`w-14 h-14 rounded-2xl bg-${s.color === 'primary' ? 'primary' : s.color + '-500'}/10 text-${s.color === 'primary' ? 'primary' : s.color + '-500'} flex items-center justify-center transition-transform duration-500 group-hover:scale-110`}>
                          {s.icon}
                        </div>
                        <div className="text-right">
                          <span className={`text-xs font-black px-2.5 py-1 rounded-full ${s.trend.startsWith('+') ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                            {s.trend}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs font-black text-muted uppercase tracking-widest mb-1">{s.label}</p>
                      <h3 className="text-3xl font-black text-text tracking-tighter mb-1">{s.value}</h3>
                      <p className="text-[10px] font-bold text-muted">{s.sub}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Chart Section */}
                <div className="glass-card p-10 relative overflow-hidden">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                      <h3 className="text-2xl font-black text-text mb-2">Revenue Growth</h3>
                      <p className="text-sm text-muted font-medium">Visualization of your store's financial performance.</p>
                    </div>
                    <div className="flex items-center gap-6 bg-surface-2 p-2 rounded-2xl border border-border">
                      <div className="flex items-center gap-2 px-4 py-2 bg-surface rounded-xl shadow-sm border border-border">
                        <span className="w-3 h-3 rounded-full bg-primary" />
                        <span className="text-xs font-black text-text uppercase tracking-widest">Revenue</span>
                      </div>
                      <div className="flex items-center gap-2 px-4 py-2">
                        <span className="w-3 h-3 rounded-full bg-border" />
                        <span className="text-xs font-black text-muted uppercase tracking-widest">Orders</span>
                      </div>
                    </div>
                  </div>

                  <div className="relative h-80 w-full">
                    <svg viewBox="0 0 1000 300" className="w-full h-full">
                      <defs>
                        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {/* Grid Lines */}
                      {[0, 1, 2, 3].map(i => (
                        <line key={i} x1="0" y1={i * 100} x2="1000" y2={i * 100} stroke="currentColor" className="text-border" strokeWidth="1" />
                      ))}
                      {/* Line Area */}
                      <motion.path 
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        d="M0,250 C100,220 200,280 300,180 C400,80 500,150 600,100 C700,50 800,120 900,80 L1000,60 L1000,300 L0,300 Z" 
                        fill="url(#chartGradient)" 
                      />
                      {/* Line Path */}
                      <motion.path 
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        d="M0,250 C100,220 200,280 300,180 C400,80 500,150 600,100 C700,50 800,120 900,80 L1000,60" 
                        stroke="var(--color-primary)" 
                        strokeWidth="5" 
                        fill="none" 
                        strokeLinecap="round"
                      />
                      {/* Animated Points */}
                      {[300, 600, 900].map((x, i) => (
                        <motion.circle 
                          key={i}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 1.5 + (i * 0.2) }}
                          cx={x} cy={i === 0 ? 180 : i === 1 ? 100 : 80} r="8" 
                          fill="var(--color-primary)" 
                          stroke="white" 
                          strokeWidth="4"
                          className="shadow-xl"
                        />
                      ))}
                    </svg>
                  </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-10">
                  {/* Recent Orders */}
                  <div className="lg:col-span-2 glass-card overflow-hidden">
                    <div className="p-8 border-b border-border flex items-center justify-between bg-surface-2/30">
                      <h3 className="font-black text-text text-lg">Recent Transactions</h3>
                      <button className="text-xs text-primary font-black uppercase tracking-widest hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="text-[10px] uppercase tracking-[0.2em] text-muted border-b border-border">
                            <th className="px-8 py-5">Order ID</th>
                            <th className="px-8 py-5">Customer</th>
                            <th className="px-8 py-5">Amount</th>
                            <th className="px-8 py-5">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {orders.slice(0, 6).map((o) => (
                            <tr key={o._id} className="hover:bg-surface-2/50 transition-colors group">
                              <td className="px-8 py-5 text-xs font-mono font-bold text-muted">#{o._id.slice(-6).toUpperCase()}</td>
                              <td className="px-8 py-5">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-black">
                                    {o.userId?.username?.[0]?.toUpperCase() || 'G'}
                                  </div>
                                  <span className="text-sm font-bold text-text">{o.userId?.username || 'Guest'}</span>
                                </div>
                              </td>
                              <td className="px-8 py-5 text-sm font-black text-text">{formatPrice(o.totalbill)}</td>
                              <td className="px-8 py-5">
                                <span className={`text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-tighter ${
                                  o.status === 'confrom' ? 'bg-emerald-500/10 text-emerald-600' : 
                                  o.status === 'pending' ? 'bg-amber-500/10 text-amber-600' : 'bg-rose-500/10 text-rose-600'
                                }`}>
                                  {o.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Inventory Health */}
                  <div className="glass-card p-8">
                    <h3 className="font-black text-text text-lg mb-8">Inventory Health</h3>
                    <div className="space-y-8">
                      {products.slice(0, 5).map((p) => (
                        <div key={p._id} className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-text truncate max-w-[160px]">{p.name}</span>
                            <span className={`text-[10px] font-black uppercase tracking-widest ${p.stock < 10 ? 'text-rose-500' : 'text-muted'}`}>{p.stock} Units left</span>
                          </div>
                          <div className="h-2 w-full bg-surface-2 rounded-full overflow-hidden border border-border shadow-inner">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min(p.stock, 100)}%` }}
                              className={`h-full rounded-full ${p.stock < 10 ? 'bg-rose-500' : 'bg-primary'} shadow-sm`} 
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => setTab('products')} className="w-full mt-10 py-4 border border-dashed border-border rounded-2xl text-xs font-black text-muted uppercase tracking-widest hover:border-primary hover:text-primary transition-all">
                      Manage All Inventory
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Products Tab */}
            {tab === 'products' && (
              <motion.div key="prods" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
                <div className="flex justify-between items-center gap-4">
                  <div className="flex items-center gap-4">
                    <button onClick={() => { setEditItem(null); setShowForm(true) }} className="btn-primary flex items-center gap-2 px-8 py-4 rounded-2xl">
                      <Plus size={20} /> <span className="font-black">New Product</span>
                    </button>
                    <button className="p-4 rounded-2xl bg-surface border border-border text-muted hover:text-primary transition-all shadow-sm">
                      <Filter size={20} />
                    </button>
                  </div>
                </div>

                <div className="glass-card overflow-hidden">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-[10px] uppercase tracking-[0.2em] text-muted border-b border-border bg-surface-2/30">
                        <th className="px-8 py-5">Product Details</th>
                        <th className="px-8 py-5">Category</th>
                        <th className="px-8 py-5">Price</th>
                        <th className="px-8 py-5">Stock Control</th>
                        <th className="px-8 py-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {pLoading ? Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={5} />) :
                        products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map((p) => (
                          <tr key={p._id} className="hover:bg-surface-2/50 transition-all group">
                            <td className="px-8 py-5">
                              <div className="flex items-center gap-4">
                                <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-border shadow-sm">
                                  <img src={p.images?.[0] || 'https://via.placeholder.com/100'} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="" />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-sm font-black text-text truncate">{p.name}</p>
                                  <p className="text-[10px] font-bold text-muted font-mono uppercase">SKU: {p.sku || p._id.slice(-6).toUpperCase()}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-5">
                              <span className="px-3 py-1.5 rounded-xl bg-surface border border-border text-[10px] font-black text-muted uppercase tracking-wider">{p.category}</span>
                            </td>
                            <td className="px-8 py-5">
                              <span className="text-base font-black text-primary">{formatPrice(p.price)}</span>
                            </td>
                            <td className="px-8 py-5">
                              <div className="flex items-center gap-3">
                                <button onClick={() => stockMutation.mutate({ id: p._id, stock: Math.max(0, p.stock - 1) })} className="w-8 h-8 rounded-xl bg-surface-2 border border-border hover:bg-white text-text flex items-center justify-center transition-all shadow-sm active:scale-90">-</button>
                                <span className={`text-sm font-black min-w-[30px] text-center ${p.stock < 10 ? 'text-rose-500' : 'text-text'}`}>{p.stock}</span>
                                <button onClick={() => stockMutation.mutate({ id: p._id, stock: p.stock + 1 })} className="w-8 h-8 rounded-xl bg-surface-2 border border-border hover:bg-white text-text flex items-center justify-center transition-all shadow-sm active:scale-90">+</button>
                              </div>
                            </td>
                            <td className="px-8 py-5 text-right">
                              <div className="flex justify-end gap-3">
                                <button onClick={() => { setEditItem(p); setShowForm(true) }} className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all flex items-center justify-center shadow-sm"><Edit3 size={16} /></button>
                                <button onClick={() => deleteProdMutation.mutate(p._id)} className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-600 hover:bg-rose-500 hover:text-white transition-all flex items-center justify-center shadow-sm"><Trash2 size={16} /></button>
                              </div>
                            </td>
                          </tr>
                        ))
                      }
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* Customers Tab */}
            {tab === 'users' && (
              <motion.div key="users" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass-card overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-[0.2em] text-muted border-b border-border bg-surface-2/30">
                      <th className="px-8 py-5">User Profile</th>
                      <th className="px-8 py-5">Email Address</th>
                      <th className="px-8 py-5">Permission Role</th>
                      <th className="px-8 py-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {uLoading ? Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={4} />) :
                      users.filter(u => u.username.toLowerCase().includes(searchTerm.toLowerCase())).map((u) => (
                        <tr key={u._id} className="hover:bg-surface-2/50 transition-all">
                          <td className="px-8 py-5">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary to-primary-dark text-white flex items-center justify-center font-black text-sm shadow-lg shadow-primary/20">
                                {u.username[0].toUpperCase()}
                              </div>
                              <span className="text-sm font-black text-text">{u.username}</span>
                            </div>
                          </td>
                          <td className="px-8 py-5 text-sm font-medium text-muted">{u.email}</td>
                          <td className="px-8 py-5">
                            <select 
                              value={u.role} 
                              onChange={(e) => roleChangeMutation.mutate({ id: u._id, role: e.target.value })}
                              className="bg-surface border border-border rounded-xl py-2 px-4 text-xs font-bold text-text outline-none focus:border-primary transition-all cursor-pointer shadow-sm"
                            >
                              {['user', 'admin', 'manager'].map(r => <option key={r} value={r} className="bg-surface">{r.toUpperCase()}</option>)}
                            </select>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <button onClick={() => deleteUserMutation.mutate(u._id)} className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-600 hover:bg-rose-500 hover:text-white transition-all flex items-center justify-center shadow-sm">
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </motion.div>
            )}

            {/* Orders Tab */}
            {tab === 'orders' && (
              <motion.div key="orders" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass-card overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-[0.2em] text-muted border-b border-border bg-surface-2/30">
                      <th className="px-8 py-5">Reference ID</th>
                      <th className="px-8 py-5">Customer</th>
                      <th className="px-8 py-5">Total Bill</th>
                      <th className="px-8 py-5">Current Status</th>
                      <th className="px-8 py-5 text-right">Manage Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {oLoading ? Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={5} />) :
                      orders.map((o) => (
                        <tr key={o._id} className="hover:bg-surface-2/50 transition-all">
                          <td className="px-8 py-5 font-mono text-xs font-bold text-muted">#{o._id.slice(-8).toUpperCase()}</td>
                          <td className="px-8 py-5 text-sm font-black text-text">{o.userId?.username || 'Guest Customer'}</td>
                          <td className="px-8 py-5 text-base font-black text-primary">{formatPrice(o.totalbill)}</td>
                          <td className="px-8 py-5">
                            <span className={`text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest ${
                              o.status === 'confrom' ? 'bg-emerald-500/10 text-emerald-600' : 
                              o.status === 'pending' ? 'bg-amber-500/10 text-amber-600' : 'bg-rose-500/10 text-rose-600'
                            }`}>
                              {o.status}
                            </span>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <select 
                              value={o.status} 
                              onChange={(e) => orderStatusMutation.mutate({ id: o._id, status: e.target.value })}
                              className="bg-surface border border-border rounded-xl py-2 px-4 text-xs font-bold text-text outline-none focus:border-primary transition-all cursor-pointer shadow-sm"
                            >
                              {['pending', 'confrom', 'cancel'].map(s => <option key={s} value={s} className="bg-surface">{s.toUpperCase()}</option>)}
                            </select>
                          </td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-md bg-text/20">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="w-full max-w-2xl bg-surface border border-border rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.2)] overflow-hidden"
            >
              <div className="px-10 py-8 border-b border-border flex items-center justify-between bg-surface-2/30">
                <div>
                  <h3 className="text-2xl font-black text-text">{editItem ? 'Update Product' : 'Add New Product'}</h3>
                  <p className="text-xs font-bold text-muted uppercase tracking-widest mt-1">Product Catalog Entry</p>
                </div>
                <button onClick={() => setShowForm(false)} className="w-12 h-12 rounded-2xl bg-surface border border-border flex items-center justify-center text-muted hover:text-danger hover:border-danger/30 transition-all shadow-sm">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="p-10 space-y-8">
                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.2em] text-muted font-black mb-3 block ml-1">Product Title</label>
                    <input className="form-input py-4 text-base font-bold" placeholder="e.g. iPhone 15 Pro Max" {...register('name', { required: true })} />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-muted font-black mb-3 block ml-1">Category</label>
                      <input className="form-input" placeholder="Electronics" {...register('category', { required: true })} />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-muted font-black mb-3 block ml-1">Brand Name</label>
                      <input className="form-input" placeholder="Apple" {...register('brand', { required: true })} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-muted font-black mb-3 block ml-1">SKU (Unique ID)</label>
                      <input className="form-input" placeholder="IPHONE-15-PRO" {...register('sku', { required: true })} />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-muted font-black mb-3 block ml-1">Image URLs (comma separated)</label>
                      <input className="form-input" placeholder="http://url1.com, http://url2.com" {...register('images', { required: true })} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-muted font-black mb-3 block ml-1">Price Point ($)</label>
                      <input className="form-input" type="number" placeholder="999.00" {...register('price', { required: true })} />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-muted font-black mb-3 block ml-1">Units in Stock</label>
                      <input className="form-input" type="number" placeholder="100" {...register('stock', { required: true })} />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-[0.2em] text-muted font-black mb-3 block ml-1">Product Narrative</label>
                    <textarea className="form-input min-h-[120px] resize-none" placeholder="Provide detailed specifications and features..." {...register('description')} />
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setShowForm(false)} className="flex-1 px-8 py-5 rounded-2xl bg-surface-2 text-text font-black uppercase tracking-widest text-xs hover:bg-border transition-all border border-border">
                    Cancel
                  </button>
                  <button type="submit" className="flex-[2] btn-primary py-5 text-lg shadow-2xl">
                    {editItem ? 'Commit Changes' : 'Publish to Store'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
