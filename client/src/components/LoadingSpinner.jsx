import { Loader2 } from 'lucide-react'

/** Full-page spinner */
export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
      <Loader2 size={32} color="#6366f1" style={{ animation: 'spin 1s linear infinite' }} />
      <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem' }}>{message}</p>
      <style>{`@keyframes spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }`}</style>
    </div>
  )
}
