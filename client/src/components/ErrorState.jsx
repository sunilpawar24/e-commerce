import { AlertCircle, RefreshCw } from 'lucide-react'

/** Full-page or inline error state */
export default function ErrorState({ message = 'Something went wrong.', onRetry, inline = false }) {
  const style = inline
    ? { padding: '2rem', textAlign: 'center' }
    : { minHeight: '50vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '2rem', textAlign: 'center' }

  return (
    <div style={style}>
      <div style={{ width: '3rem', height: '3rem', borderRadius: '50%', background: 'rgba(239,68,68,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <AlertCircle size={22} color="#ef4444" />
      </div>
      <div>
        <h3 style={{ fontWeight: 600, color: 'var(--color-text)', marginBottom: '0.3rem' }}>Oops!</h3>
        <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem' }}>{message}</p>
      </div>
      {onRetry && (
        <button onClick={onRetry} className="btn-outline" style={{ marginTop: '0.5rem' }}>
          <RefreshCw size={15} /> Try Again
        </button>
      )}
    </div>
  )
}
