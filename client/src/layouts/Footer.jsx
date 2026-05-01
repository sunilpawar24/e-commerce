import { Link } from 'react-router-dom'
import { Package, Globe, Link2, Share2, Mail, Phone, MapPin, ArrowRight } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0a0f1a] pt-20 pb-10 border-t border-slate-800 mt-20">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 text-center md:text-left">
          
          {/* Brand & About */}
          <div className="lg:pr-8 flex flex-col items-center md:items-start">
            <Link to="/" className="flex items-center gap-3 mb-6 text-white no-underline">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-[#7c3aed] flex items-center justify-center shadow-[0_4px_18px_rgba(79,70,229,0.4)] relative overflow-hidden">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 01-8 0"/>
                </svg>
              </div>
              <span className="font-outfit font-black text-2xl text-white tracking-[-0.03em]">
                SHOP<span className="text-primary">EASE</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-sm mx-auto md:mx-0">
              Your ultimate destination for premium products. We blend aesthetic design with everyday functionality to deliver an unparalleled shopping experience.
            </p>
            <div className="flex gap-3">
              {[Globe, Link2, Share2].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-slate-800/50 border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 hover:-translate-y-1"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-bold text-white mb-6 text-lg tracking-wide">Explore</h4>
            <div className="flex flex-col gap-4">
              {[
                { to: '/',         label: 'Home' },
                { to: '/products', label: 'All Products' },
                { to: '/categories', label: 'Top Categories' },
                { to: '/wishlist', label: 'My Wishlist' },
                { to: '/cart',     label: 'Shopping Cart' },
              ].map((l) => (
                <Link 
                  key={l.to} 
                  to={l.to} 
                  className="text-slate-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2 group justify-center md:justify-start"
                >
                  <ArrowRight size={12} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-primary" />
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Customer Service */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-bold text-white mb-6 text-lg tracking-wide">Support</h4>
            <div className="flex flex-col gap-4">
              {[
                { to: '/faq',       label: 'Help Center & FAQ' },
                { to: '/shipping',  label: 'Shipping Information' },
                { to: '/returns',   label: 'Returns & Exchanges' },
                { to: '/track',     label: 'Track Your Order' },
                { to: '/contact',   label: 'Contact Us' },
              ].map((l) => (
                <Link 
                  key={l.to} 
                  to={l.to} 
                  className="text-slate-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2 group justify-center md:justify-start"
                >
                  <ArrowRight size={12} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-primary" />
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-bold text-white mb-6 text-lg tracking-wide">Get in Touch</h4>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-4 text-sm text-slate-400 group">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <MapPin size={14} />
                </div>
                <p className="leading-relaxed">123 Premium Blvd, Suite 400<br/>Mumbai, India 400001</p>
              </div>
              
              <div className="flex flex-col md:flex-row items-center md:items-start gap-4 text-sm text-slate-400 group">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Phone size={14} />
                </div>
                <p>+91 9876 543 210</p>
              </div>
              
              <div className="flex flex-col md:flex-row items-center md:items-start gap-4 text-sm text-slate-400 group">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Mail size={14} />
                </div>
                <p>support@shopease.com</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {year} ShopEase. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((t) => (
              <a 
                key={t} 
                href="#" 
                className="text-slate-500 hover:text-primary text-sm transition-colors duration-200"
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
