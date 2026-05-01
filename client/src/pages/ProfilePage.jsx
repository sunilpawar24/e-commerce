import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { User, Mail, Shield, Save, Package } from 'lucide-react'
import toast from 'react-hot-toast'
import { getProfile, updateProfile } from '../services/api/authService'
import { updateUser, selectUser } from '../store/slices/authSlice'
import { getInitials } from '../utils/helpers'
import LoadingSpinner from '../components/LoadingSpinner'

export default function ProfilePage() {
  const dispatch     = useDispatch()
  const qc           = useQueryClient()
  const currentUser  = useSelector(selectUser)

  const { data, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn:  async () => { const r = await getProfile(); return r.data },
  })

  const profile = data?.user || data || currentUser

  const { register, handleSubmit, formState: { errors, isDirty } } = useForm({
    values: { username: profile?.username || '', email: profile?.email || '' },
  })

  const updateMutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (res) => {
      const updated = res.data?.user || res.data
      dispatch(updateUser(updated))
      qc.invalidateQueries({ queryKey: ['profile'] })
      toast.success('Profile updated!')
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Update failed'),
  })

  if (isLoading) return <LoadingSpinner message="Loading profile…" />

  return (
    <div className="container-custom" style={{ padding: '2.5rem 1.5rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 className="section-heading" style={{ marginBottom: '2rem' }}>My Profile</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>

        {/* Avatar card */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{ width: '6rem', height: '6rem', borderRadius: '50%', background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '2rem', fontWeight: 700, color: 'white' }}>
            {getInitials(profile?.username)}
          </div>
          <h2 style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-text)', marginBottom: '0.25rem' }}>{profile?.username}</h2>
          <p style={{ color: 'var(--color-muted)', fontSize: '0.875rem', marginBottom: '0.75rem' }}>{profile?.email}</p>
          <span className={`badge ${profile?.role === 'admin' ? 'badge-primary' : 'badge-success'}`} style={{ textTransform: 'capitalize' }}>
            <Shield size={11} style={{ marginRight: '0.25rem' }} />
            {profile?.role || 'user'}
          </span>

          <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {[
              { icon: <User size={14} />,    label: 'Username', value: profile?.username },
              { icon: <Mail size={14} />,    label: 'Email',    value: profile?.email    },
              { icon: <Package size={14} />, label: 'Role',     value: profile?.role     },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 0.75rem', background: 'var(--color-surface-2)', borderRadius: '8px', fontSize: '0.8rem' }}>
                <span style={{ color: '#6366f1' }}>{item.icon}</span>
                <span style={{ color: 'var(--color-muted)', flex: 1 }}>{item.label}</span>
                <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Edit form */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass-card" style={{ padding: '1.5rem' }}>
          <h2 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-text)', marginBottom: '1.5rem' }}>Edit Profile</h2>
          <form onSubmit={handleSubmit((data) => updateMutation.mutate(data))}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div>
              <label className="form-label">Username</label>
              <div style={{ position: 'relative' }}>
                <User size={15} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
                <input className="form-input" style={{ paddingLeft: '2.5rem' }} placeholder="Username"
                  {...register('username', { required: 'Required', minLength: { value: 4, message: 'Min 4 chars' } })} />
              </div>
              {errors.username && <p style={{ color: '#f87171', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.username.message}</p>}
            </div>

            <div>
              <label className="form-label">Email</label>
              <div style={{ position: 'relative' }}>
                <Mail size={15} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
                <input className="form-input" style={{ paddingLeft: '2.5rem' }} placeholder="Email" type="email"
                  {...register('email', { required: 'Required' })} />
              </div>
              {errors.email && <p style={{ color: '#f87171', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.email.message}</p>}
            </div>

            <button type="submit" className="btn-primary" disabled={updateMutation.isPending || !isDirty}
              style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
              <Save size={15} /> {updateMutation.isPending ? 'Saving…' : 'Save Changes'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
