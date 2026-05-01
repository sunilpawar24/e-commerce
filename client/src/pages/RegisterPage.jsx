import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Mail, Lock, Eye, EyeOff, Package, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

export default function RegisterPage() {
  const { register: registerUser, registerLoading } = useAuth()
  const [showPwd, setShowPwd] = useState(false)

  const { register, handleSubmit, watch, formState: { errors } } = useForm()
  const pwd = watch('password')

  const onSubmit = (data) => {
    const { confirmPassword, ...rest } = data
    registerUser(rest)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: 'var(--color-bg)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'fixed', top: '-20%', right: '-10%', width: '500px', height: '500px', borderRadius: '50%', background: 'rgba(99,102,241,0.08)', filter: 'blur(80px)', pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', bottom: '-20%', left: '-10%', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(139,92,246,0.08)', filter: 'blur(80px)', pointerEvents: 'none' }} />

      <motion.div
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        className="glass-card"
        style={{ width: '100%', maxWidth: '440px', padding: '2.5rem', position: 'relative', zIndex: 1 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '3rem', height: '3rem', borderRadius: '12px', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', marginBottom: '1rem' }}>
            <Package size={22} color="white" />
          </div>
          <h1 style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: '1.6rem', color: 'var(--color-text)' }}>Create account</h1>
          <p style={{ color: 'var(--color-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>Join ShopEase and start shopping</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Username */}
          <div>
            <label className="form-label">Username</label>
            <div style={{ position: 'relative' }}>
              <User size={16} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
              <input id="reg-username" type="text" placeholder="johndoe" className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                {...register('username', {
                  required: 'Username is required',
                  minLength: { value: 4, message: 'Min 4 characters' },
                })}
              />
            </div>
            {errors.username && <p style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '0.3rem' }}>{errors.username.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="form-label">Email address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
              <input id="reg-email" type="email" placeholder="you@example.com" className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                {...register('email', { required: 'Email is required' })}
              />
            </div>
            {errors.email && <p style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '0.3rem' }}>{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
              <input id="reg-password" type={showPwd ? 'text' : 'password'} placeholder="Min 6 characters" className="form-input"
                style={{ paddingLeft: '2.5rem', paddingRight: '2.75rem' }}
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Min 6 characters' },
                })}
              />
              <button type="button" onClick={() => setShowPwd(!showPwd)}
                style={{ position: 'absolute', right: '0.875rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-muted)' }}>
                {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '0.3rem' }}>{errors.password.message}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="form-label">Confirm Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
              <input id="reg-confirm" type="password" placeholder="Re-enter password" className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                {...register('confirmPassword', {
                  required: 'Please confirm password',
                  validate: (v) => v === pwd || 'Passwords do not match',
                })}
              />
            </div>
            {errors.confirmPassword && <p style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '0.3rem' }}>{errors.confirmPassword.message}</p>}
          </div>

          <button type="submit" className="btn-primary" disabled={registerLoading}
            style={{ width: '100%', justifyContent: 'center', padding: '0.75rem', fontSize: '0.95rem', marginTop: '0.5rem' }}>
            {registerLoading ? 'Creating account…' : <><span>Create Account</span> <ArrowRight size={16} /></>}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--color-muted)', fontSize: '0.875rem' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#6366f1', fontWeight: 600, textDecoration: 'none' }}>Sign in →</Link>
        </p>
      </motion.div>
    </div>
  )
}
