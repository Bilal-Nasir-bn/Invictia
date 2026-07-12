import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// INVICTIA Logomark SVG component
function LogoMark({ size = 28, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect x="14" y="4" width="4" height="24" rx="2" fill="#00D4FF"/>
      <rect x="8" y="4" width="16" height="4" rx="2" fill="#00D4FF"/>
      <rect x="8" y="24" width="16" height="4" rx="2" fill="#00D4FF"/>
      <circle cx="16" cy="6" r="3" fill="#8B5CF6"/>
      <circle cx="16" cy="26" r="3" fill="#8B5CF6"/>
      <circle cx="16" cy="16" r="2.5" fill="#00D4FF"/>
    </svg>
  )
}

const navLinks = [
  { label: 'Features',      href: '#features' },
  { label: 'How It Works',  href: '#how-it-works' },
  { label: 'Pricing',       href: '#pricing' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0 1.5rem',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled
          ? 'rgba(5, 8, 16, 0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(0, 212, 255, 0.1)'
          : '1px solid transparent',
        transition: 'all 0.4s ease',
      }}
    >
      {/* Logo */}
      <a
        href="#"
        id="invictia-logo"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.625rem',
          textDecoration: 'none',
        }}
      >
        <LogoMark size={28} />
        <span style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 900,
          fontSize: '1.125rem',
          letterSpacing: '0.32em',
          background: 'linear-gradient(135deg, #00D4FF 0%, #8B5CF6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          INVICTIA
        </span>
      </a>

      {/* Desktop Nav Links */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '2rem',
      }}
        className="hidden md:flex"
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            id={`nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
            style={{
              color: '#94A3B8',
              textDecoration: 'none',
              fontSize: '0.875rem',
              fontWeight: 500,
              letterSpacing: '0.02em',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => e.target.style.color = '#00D4FF'}
            onMouseLeave={(e) => e.target.style.color = '#94A3B8'}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          id="nav-cta-btn"
          className="btn-primary"
          style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}
        >
          Book a Demo
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        id="mobile-menu-btn"
        onClick={() => setMobileOpen(!mobileOpen)}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          gap: '5px',
          padding: '4px',
        }}
        className="flex md:hidden"
        aria-label="Toggle mobile menu"
      >
        {[0, 1, 2].map((i) => (
          <span key={i} style={{
            display: 'block',
            width: '22px',
            height: '2px',
            background: '#00D4FF',
            borderRadius: '2px',
            transition: 'all 0.3s',
            transform: mobileOpen && i === 0 ? 'rotate(45deg) translate(5px, 5px)'
              : mobileOpen && i === 1 ? 'scaleX(0)'
              : mobileOpen && i === 2 ? 'rotate(-45deg) translate(5px, -5px)'
              : 'none',
            opacity: mobileOpen && i === 1 ? 0 : 1,
          }} />
        ))}
      </button>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'absolute',
              top: '64px',
              left: 0,
              right: 0,
              background: 'rgba(5, 8, 16, 0.97)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(0, 212, 255, 0.15)',
              padding: '1.25rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  color: '#94A3B8',
                  textDecoration: 'none',
                  fontSize: '1rem',
                  fontWeight: 500,
                  padding: '0.5rem 0',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className="btn-primary" style={{ textAlign: 'center' }}>
              Book a Demo
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
