import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Globe } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Contact form:', data)
    toast.success('Message sent! We\'ll get back to you within 24 hours.')
    reset()
  }

  const contactInfo = [
    { 
      icon: <Mail className="w-6 h-6" />, 
      title: 'Email Us', 
      info: 'support@shopease.com', 
      sub: 'Dedicated support team',
      color: 'bg-blue-500/10 text-blue-600'
    },
    { 
      icon: <Phone className="w-6 h-6" />, 
      title: 'Call Us', 
      info: '+91 9876 543 210', 
      sub: 'Mon–Sat, 9am–6pm IST',
      color: 'bg-emerald-500/10 text-emerald-600'
    },
    { 
      icon: <MapPin className="w-6 h-6" />, 
      title: 'Visit Us', 
      info: 'Mumbai, Maharashtra', 
      sub: 'Headquarters, India',
      color: 'bg-rose-500/10 text-rose-600'
    },
  ]

  const extraFeatures = [
    { icon: <Clock className="w-5 h-5" />, text: '24/7 Response Time' },
    { icon: <MessageCircle className="w-5 h-5" />, text: 'Live Chat Available' },
    { icon: <Globe className="w-5 h-5" />, text: 'Global Shipping Support' },
  ]

  return (
    <div className="bg-bg min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-slate-100/50 to-bg" />
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-slate-200/40 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/4 pointer-events-none" />

        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-1.5 rounded-full bg-white border border-slate-200 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6 inline-block shadow-sm">
              Get In Touch
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-slate-800 mb-6 tracking-tight">
              We're Here to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-slate-400">Help You</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">
              Have a question about our products, orders, or just want to say hi? 
              Our team is ready to assist you with anything you need.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="grid gap-4">
                {contactInfo.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-6 flex gap-5 items-start group hover:translate-x-2 transition-all duration-300"
                  >
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${item.color}`}>
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 text-lg mb-1">{item.title}</h3>
                      <p className="text-primary font-bold mb-1">{item.info}</p>
                      <p className="text-slate-400 text-sm font-medium">{item.sub}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="p-8 rounded-[2rem] bg-slate-800 text-white relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
                <h4 className="text-xl font-bold mb-6 relative z-10">Why choose our support?</h4>
                <ul className="space-y-4 relative z-10">
                  {extraFeatures.map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300 font-medium">
                      <div className="text-primary">{f.icon}</div>
                      {f.text}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Right Column: Contact Form */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <div className="glass-card p-8 md:p-12 relative overflow-hidden">
                {/* Decorative background for the card */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
                
                <div className="relative z-10">
                  <h2 className="text-2xl font-black text-slate-800 mb-2">Send us a Message</h2>
                  <p className="text-slate-500 font-medium mb-10">Fill out the form below and we'll get back to you shortly.</p>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                        <input 
                          className={`form-input ${errors.name ? 'border-danger' : ''}`}
                          placeholder="John Doe" 
                          {...register('name', { required: 'Full name is required' })} 
                        />
                        {errors.name && <p className="text-danger text-xs font-bold mt-1 ml-1">{errors.name.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                        <input 
                          type="email"
                          className={`form-input ${errors.email ? 'border-danger' : ''}`}
                          placeholder="john@example.com" 
                          {...register('email', { 
                            required: 'Email is required',
                            pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                          })} 
                        />
                        {errors.email && <p className="text-danger text-xs font-bold mt-1 ml-1">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
                      <input 
                        className={`form-input ${errors.subject ? 'border-danger' : ''}`}
                        placeholder="What's this about?" 
                        {...register('subject', { required: 'Subject is required' })} 
                      />
                      {errors.subject && <p className="text-danger text-xs font-bold mt-1 ml-1">{errors.subject.message}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                      <textarea 
                        className={`form-input min-h-[150px] resize-none ${errors.message ? 'border-danger' : ''}`}
                        placeholder="Your detailed message here..." 
                        {...register('message', { required: 'Message cannot be empty' })} 
                      />
                      {errors.message && <p className="text-danger text-xs font-bold mt-1 ml-1">{errors.message.message}</p>}
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="btn-primary w-full py-4 rounded-2xl group"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Map or Location Section - Optional visual filler */}
      <section className="pb-24">
        <div className="container-custom">
          <div className="relative h-[300px] rounded-[3rem] overflow-hidden grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700 shadow-xl border border-slate-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709657!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x1ad197c00e737c3!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1672561548215!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  )
}
