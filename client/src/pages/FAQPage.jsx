import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'

const FAQS = [
  { q: 'How do I track my order?',                    a: 'Once your order is confirmed, you can view its status on the "My Orders" page. We also send email updates at each stage.' },
  { q: 'What is the return policy?',                  a: 'We offer a 30-day hassle-free return policy. Simply contact our support team and we\'ll arrange a pickup.' },
  { q: 'Is my payment information secure?',           a: 'Absolutely. We use industry-standard SSL encryption for all transactions. Your card details are never stored on our servers.' },
  { q: 'How long does delivery take?',                a: 'Standard delivery takes 3–5 business days. Express delivery (1–2 days) is available at an additional charge.' },
  { q: 'Can I cancel my order?',                      a: 'Yes, you can cancel your order before it is shipped. Go to My Orders, find the order, and hit Cancel.' },
  { q: 'Do you offer free shipping?',                 a: 'Yes! All orders above ₹499 qualify for free standard shipping.' },
  { q: 'How do I add products to my wishlist?',       a: 'Click the heart icon on any product card or detail page. You must be logged in to save items.' },
  { q: 'How do I change my account password?',        a: 'Use the "Forgot Password" link on the login page to receive a reset email.' },
]

export default function FAQPage() {
  const [open, setOpen] = useState(null)

  return (
    <div className="container-custom" style={{ padding: '3rem 1.5rem', maxWidth: '760px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 className="section-heading">Frequently Asked Questions</h1>
        <p className="section-subheading">Everything you need to know about ShopEase</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {FAQS.map((faq, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
            className="glass-card" style={{ overflow: 'hidden' }}>
            <button onClick={() => setOpen(open === i ? null : i)}
              style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.1rem 1.25rem', background: 'none', border: 'none', cursor: 'pointer', gap: '1rem' }}>
              <span style={{ fontWeight: 600, color: 'var(--color-text)', textAlign: 'left', fontSize: '0.95rem' }}>{faq.q}</span>
              <span style={{ color: '#6366f1', flexShrink: 0 }}>
                {open === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ overflow: 'hidden' }}>
                  <p style={{ padding: '0 1.25rem 1.1rem', color: 'var(--color-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>{faq.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '3rem', padding: '2rem', background: 'rgba(99,102,241,0.07)', borderRadius: '16px', border: '1px solid rgba(99,102,241,0.2)' }}>
        <p style={{ color: 'var(--color-text)', fontWeight: 600, marginBottom: '0.5rem' }}>Still have questions?</p>
        <p style={{ color: 'var(--color-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>Our support team is ready to help you out.</p>
        <a href="/contact" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          Contact Support
        </a>
      </div>
    </div>
  )
}
