/**
 * Format a price number to INR currency string.
 * e.g. formatPrice(1999.99) → "₹1,999.99"
 */
export const formatPrice = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style:    'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount || 0)

/**
 * Calculate discounted price.
 * discountedPrice(1000, 20) → 800
 */
export const discountedPrice = (price, discount) =>
  price - (price * (discount || 0)) / 100

/**
 * Get status badge class based on order status string.
 */
export const orderStatusClass = (status) => {
  switch (status) {
    case 'pending':  return 'badge-warning'
    case 'confrom':  return 'badge-success'
    case 'cancel':   return 'badge-danger'
    default:         return 'badge-primary'
  }
}

/** Human-readable order status label */
export const orderStatusLabel = (status) => {
  switch (status) {
    case 'pending': return 'Pending'
    case 'confrom': return 'Confirmed'
    case 'cancel':  return 'Cancelled'
    default:        return status
  }
}

/**
 * Truncate text to a given length.
 */
export const truncate = (str, length = 80) =>
  str?.length > length ? str.slice(0, length) + '…' : str

/**
 * Get initials from a username string.
 * e.g. "John Doe" → "JD"
 */
export const getInitials = (name = '') =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

/**
 * Generate a placeholder image URL with category label.
 */
export const categoryImage = (category) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(category)}&background=6366f1&color=fff&size=200`
