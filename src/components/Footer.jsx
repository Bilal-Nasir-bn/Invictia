import React from 'react'
import { motion } from 'framer-motion'

function LogoMark({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect x="14" y="4" width="4" height="24" rx="2" fill="#00D4FF"/>
      <rect x="8" y="4" width="16" height="4" rx="2" fill="#00D4FF"/>
      <rect x="8" y="24" width="16" height="4" rx="2" fill="#00D4FF"/>
      <circle cx="16" cy="6" r="3" fill="#8B5CF6"/>
      <circle cx="16" cy="26" r="3" fill="#8B5CF6"/>
      <circle cx="16" cy="16" r="2.5" fill="#00D4FF"/>
    </svg>
  )
}

const footerLinks = [
  { label: 'Features',     href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Dashboard',    href: '#dashboard' },
  { label: 'Pricing',      href: '#pricing' },
  { label: 'Book a Demo',  href: '#contact' },
]

const socialLinks = [
  {
    label: 'Twitter/X',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.632L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer style={{
      background: '#050810',
      borderTop: '1px solid rgba(0, 212, 255, 0.08)',
      padding: '3.5rem 1.5rem 2rem',
      position: 'relative',
    }}>
      {/* Top glow line */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '40%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, #00D4FF33, transparent)',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Main footer row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'start',
          gap: '2rem',
          marginBottom: '3rem',
        }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.75rem' }}>
              <LogoMark size={24} />
              <span style={{
                fontWeight: 900,
                fontSize: '1.0625rem',
                letterSpacing: '0.3em',
                background: 'linear-gradient(135deg, #00D4FF 0%, #8B5CF6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                INVICTIA
              </span>
            </div>
            <p style={{
              color: '#334155',
              fontSize: '0.875rem',
              lineHeight: 1.6,
              maxWidth: '260px',
            }}>
              AI That Qualifies. Never Sleeps.
              {/* Alternate taglines:
                  "Your Best Closer. Always On."
                  "Qualify Every Lead. Miss Nothing." */}
            </p>
          </div>

          {/* Nav links */}
          <nav style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.625rem',
            alignItems: 'center',
          }}>
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  color: '#475569',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => e.target.style.color = '#00D4FF'}
                onMouseLeave={(e) => e.target.style.color = '#475569'}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Contact + Social */}
          <div style={{ textAlign: 'right' }}>
            <a
              href="mailto:hello@invictia.ai"
              style={{
                color: '#00D4FF',
                fontSize: '0.875rem',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'block',
                marginBottom: '1.25rem',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => e.target.style.opacity = '0.7'}
              onMouseLeave={(e) => e.target.style.opacity = '1'}
            >
              hello@invictia.ai
            </a>
            <div style={{ display: 'flex', gap: '0.875rem', justifyContent: 'flex-end' }}>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  style={{
                    color: '#334155',
                    transition: 'color 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#00D4FF'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#334155'}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.04)',
          paddingTop: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap',
        }}>
          <span style={{ color: '#1E293B', fontSize: '0.8rem' }}>
            © {new Date().getFullYear()} INVICTIA. All rights reserved.
          </span>
          <span style={{ color: '#1E293B', fontSize: '0.8rem' }}>
            Built for SMMA agencies that refuse to lose leads.
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            text-align: left !important;
          }
          .footer-grid > div:last-child {
            text-align: left !important;
          }
          .footer-grid > div:last-child > div {
            justify-content: flex-start !important;
          }
          .footer-grid > nav {
            align-items: flex-start !important;
          }
        }
      `}</style>
    </footer>
  )
}
