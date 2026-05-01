import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'

/** Empty state card with optional action CTA */
export default function EmptyState({ icon: Icon = ShoppingBag, title = 'Nothing here yet', message = '', ctaText, ctaTo }) {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
      <div style={{ width: '5rem', height: '5rem', borderRadius: '50%', background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={32} color="#6366f1" />
      </div>
      <h3 style={{ fontWeight: 700, fontSize: '1.2rem', color: 'var(--color-text)' }}>{title}</h3>
      {message && <p style={{ color: 'var(--color-muted)', maxWidth: '320px', lineHeight: 1.6 }}>{message}</p>}
      {ctaText && ctaTo && (
        <Link to={ctaTo} className="btn-primary" style={{ marginTop: '0.5rem' }}>{ctaText}</Link>
      )}
    </div>
  )
}
