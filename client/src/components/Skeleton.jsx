/** Skeleton loading placeholders */

export function ProductCardSkeleton() {
  return (
    <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', overflow: 'hidden' }}>
      <div className="skeleton" style={{ height: '200px' }} />
      <div style={{ padding: '1rem' }}>
        <div className="skeleton" style={{ height: '14px', marginBottom: '0.5rem', width: '60%' }} />
        <div className="skeleton" style={{ height: '18px', marginBottom: '0.75rem' }} />
        <div className="skeleton" style={{ height: '14px', width: '40%' }} />
      </div>
    </div>
  )
}

export function TableRowSkeleton({ cols = 5 }) {
  return (
    <tr>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} style={{ padding: '0.85rem 1rem', borderBottom: '1px solid var(--color-border)' }}>
          <div className="skeleton" style={{ height: '14px' }} />
        </td>
      ))}
    </tr>
  )
}

export function TextSkeleton({ lines = 3, width = '100%' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="skeleton" style={{ height: '14px', width: i === lines - 1 ? '60%' : width }} />
      ))}
    </div>
  )
}
