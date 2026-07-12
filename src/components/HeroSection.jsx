import React, { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'

// Lazy-load the 3D world — text/CTA is visible instantly
const InvictiaWorld = lazy(() => import('./three/InvictiaWorld'))

// ---- Gradient Fallback for 3D canvas ----
function WorldFallback() {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'radial-gradient(ellipse 80% 60% at 60% 50%, #00D4FF15 0%, #8B5CF610 40%, transparent 70%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{
        width: 120,
        height: 120,
        borderRadius: '50%',
        border: '2px solid rgba(0, 212, 255, 0.3)',
        animation: 'spin 3s linear infinite, glow-pulse 2s ease-in-out infinite',
        borderTopColor: '#00D4FF',
      }} />
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}

// ---- Headline word-by-word animation ----
const headline = ['AI That', 'Qualifies.', 'Never Sleeps.']

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '64px', // navbar height
        background: 'radial-gradient(ellipse 100% 80% at 50% -10%, #0D1526 0%, #050810 60%)',
      }}
    >
      {/* Background grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(0, 212, 255, 0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 212, 255, 0.04) 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
        pointerEvents: 'none',
      }} />

      {/* Radial glow spots */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '5%',
        width: '40vw',
        height: '40vw',
        background: 'radial-gradient(circle, #00D4FF08 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '5%',
        width: '30vw',
        height: '30vw',
        background: 'radial-gradient(circle, #8B5CF608 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '2rem 1.5rem',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
        gap: '3rem',
        alignItems: 'center',
      }}
        className="hero-grid"
      >
        {/* Left: Text content */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.375rem 0.875rem',
              borderRadius: '100px',
              border: '1px solid rgba(0, 212, 255, 0.3)',
              background: 'rgba(0, 212, 255, 0.06)',
              marginBottom: '1.5rem',
            }}
          >
            <span style={{ fontSize: 8, color: '#00D4FF' }}>●</span>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#00D4FF', letterSpacing: '0.06em' }}>
              AI-POWERED LEAD QUALIFICATION
            </span>
          </motion.div>

          {/* Main Headline */}
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: '-0.02em',
            marginBottom: '1.5rem',
          }}>
            {/* "Alternate taglines — choose any:
                1. "AI That Qualifies. Never Sleeps." (primary)
                2. "Your Best Closer. Always On."
                3. "Qualify Every Lead. Miss Nothing."
                4. "From Traffic to Booked Call — Automated." */}
            {headline.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'block' }}
              >
                {i === 0 ? (
                  <span style={{ color: '#E2E8F0' }}>{word}</span>
                ) : i === 1 ? (
                  <span style={{
                    background: 'linear-gradient(135deg, #00D4FF 0%, #8B5CF6 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>{word}</span>
                ) : (
                  <span style={{ color: '#94A3B8' }}>{word}</span>
                )}
              </motion.span>
            ))}
          </h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.5 }}
            style={{
              fontSize: '1.125rem',
              color: '#64748B',
              lineHeight: 1.7,
              maxWidth: '480px',
              marginBottom: '2.5rem',
            }}
          >
            INVICTIA qualifies every inbound lead instantly — 24/7, no days off.
            Your agency books more calls, closes more clients, and
            <span style={{ color: '#94A3B8', fontWeight: 600 }}> misses nothing</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
          >
            <a href="#contact" id="hero-cta-primary" className="btn-primary">
              Book a Free Demo
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#how-it-works" id="hero-cta-secondary" className="btn-ghost">
              See How It Works
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.5 }}
            style={{
              marginTop: '3rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {/* Stat pills */}
            {[
              { value: '24/7', label: 'Always qualifying' },
              { value: '< 90s', label: 'Response time' },
              { value: '3×', label: 'More booked calls' },
            ].map((stat) => (
              <div key={stat.value} style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #00D4FF, #8B5CF6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>{stat.value}</div>
                <div style={{ fontSize: '0.75rem', color: '#475569', marginTop: 2 }}>{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: 3D World */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.9, ease: 'easeOut' }}
          style={{
            position: 'relative',
            height: 'clamp(400px, 55vw, 600px)',
            width: '100%',
          }}
        >
          <Suspense fallback={<WorldFallback />}>
            <InvictiaWorld />
          </Suspense>

          {/* Instruction hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            style={{
              position: 'absolute',
              bottom: '1rem',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#475569',
              fontSize: '0.75rem',
              pointerEvents: 'none',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M7 4v16M17 4v16M3 8h4m10 0h4M3 16h4m10 0h4" strokeLinecap="round"/>
            </svg>
            Drag to explore · Hover objects for details
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          color: '#334155',
          fontSize: '0.7rem',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}
      >
        <span>Scroll</span>
        <div style={{
          width: 1,
          height: 32,
          background: 'linear-gradient(180deg, #00D4FF 0%, transparent 100%)',
          animation: 'float 2s ease-in-out infinite',
        }} />
      </motion.div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
