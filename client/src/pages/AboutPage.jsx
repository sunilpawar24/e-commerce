import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Package, Zap, Shield, Heart, Globe, Award, Users, TrendingUp } from 'lucide-react'

export default function AboutPage() {
  const values = [
    { icon: <Shield size={28} />, title: 'Trust & Security', desc: 'We employ state-of-the-art encryption and fraud prevention to keep your shopping safe.' },
    { icon: <Award size={28} />, title: 'Curated Quality', desc: 'Every item in our catalog passes a rigorous 5-point quality check before listing.' },
    { icon: <TrendingUp size={28} />, title: 'Innovation', desc: 'Leading the future of e-commerce with AI-powered personalized recommendations.' },
    { icon: <Globe size={28} />, title: 'Sustainability', desc: 'We are committed to eco-friendly packaging and carbon-neutral shipping by 2025.' },
  ]

  const stats = [
    { n: '1.2M+', label: 'Orders Delivered', icon: <Package /> },
    { n: '98%', label: 'Customer Rating', icon: <Heart /> },
    { n: '150+', label: 'Global Partners', icon: <Globe /> },
    { n: '24/7', label: 'Expert Support', icon: <Users /> },
  ]

  return (
    <div className="overflow-hidden bg-bg">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-slate-100/50 to-bg" />

        <div className="absolute -top-24 -right-24 w-[30rem] h-[30rem] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute top-1/2 -left-24 w-[20rem] h-[20rem] bg-slate-300/20 blur-[80px] rounded-full pointer-events-none" />

        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="px-5 py-2 rounded-full bg-white border border-slate-200 text-primary text-xs font-black uppercase tracking-widest mb-8 inline-block shadow-sm">
              Our Visionary Journey
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-black text-slate-800 mb-6 tracking-tight leading-tight">
              Redefining the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-slate-400">Modern Retail</span> Experience
            </h1>
            <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
              At ShopEase, we don't just sell products; we curate experiences that empower lifestyle and inspire confidence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-24 bg-white relative">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-slate-100 blur-2xl rounded-[3rem]" />
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                className="relative rounded-3xl shadow-xl border border-slate-100 z-10 object-cover aspect-[4/3]"
                alt="Our Workspace"
              />
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-2xl z-20 hidden lg:flex flex-col justify-center">
                <p className="text-5xl font-black text-primary mb-2">10+</p>
                <p className="text-sm text-slate-500 font-bold leading-snug">Years of Excellence in E-commerce</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-800 mb-8 leading-tight">Born from a Passion for <span className="text-primary">Quality</span></h2>
              <p className="text-lg text-slate-500 mb-10 leading-relaxed">
                Founded in 2014, ShopEase began as a small project in a shared workspace with a singular goal: to eliminate the friction between discovery and delivery. Today, we've grown into a global community of over 1.2 million shoppers who trust us for their daily needs.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                  <h4 className="text-slate-800 font-bold mb-2 text-lg">Human-Centric</h4>
                  <p className="text-sm text-slate-500">Built by people, for people.</p>
                </div>
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                  <h4 className="text-slate-800 font-bold mb-2 text-lg">Ethical Sourcing</h4>
                  <p className="text-sm text-slate-500">Integrity in every supply chain.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 relative overflow-hidden bg-slate-50">
        <div className="container-custom relative z-10">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-6">The ShopEase Standard</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">The principles that guide our every decision, from product selection to customer support.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {v.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">{v.title}</h3>
                <p className="text-slate-500 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="relative bg-white rounded-[2rem] p-8 md:p-10 text-center shadow-[0_10px_40px_rgb(0,0,0,0.03)] border border-slate-100 group hover:shadow-[0_20px_60px_rgb(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary/0 via-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="text-primary mb-8 flex justify-center">
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner">
                      {s.icon}
                    </div>
                  </div>
                  <h2 className="text-5xl md:text-6xl font-black text-slate-800 mb-4 tracking-tighter drop-shadow-sm">
                    {s.n}
                  </h2>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-[0.2em] group-hover:text-primary transition-colors duration-300">
                    {s.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container-custom">
          <div className="relative rounded-[3rem] bg-gradient-to-br from-white to-slate-50 p-12 md:p-24 text-center overflow-hidden shadow-[0_20px_60px_rgb(0,0,0,0.05)] border border-slate-200 group">
            {/* Subtle Abstract Background Shapes */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[100px] rounded-full pointer-events-none transition-transform duration-1000 group-hover:scale-150" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-300/20 blur-[100px] rounded-full pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10 max-w-3xl mx-auto"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 mb-8 tracking-tight leading-tight">
                Ready to experience <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-slate-500">the future of shopping?</span>
              </h2>
              <p className="text-slate-500 text-lg md:text-xl mb-12 font-medium">
                Join the elite community of 1.2M+ shoppers who choose excellence every day.
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
                <Link to="/products" className="btn-primary px-12 py-5 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20">
                  Start Shopping Now
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
