import React, { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'

const InvictiaWorld = lazy(() => import('./three/InvictiaWorld'))

export default function FinalCTA() {
  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: '#050810',
        padding: '6rem 1.5rem',
      }}
    >
      {/* 3D World background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.35,
        zIndex: 0,
      }}>
        <Suspense fallback={
          <div style={{
            width: '100%',
            height: '100%',
            background: 'radial-gradient(ellipse 80% 60% at 50% 50%, #00D4FF10 0%, transparent 70%)',
          }} />
        }>
          <InvictiaWorld compact />
        </Suspense>
      </div>

      {/* Vignette overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `
          radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, #050810 100%),
          linear-gradient(180deg, #05081080 0%, transparent 30%, transparent 70%, #05081080 100%)
        `,
        zIndex: 1,
        pointerEvents: 'none',
      }} />

      {/* Grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
        zIndex: 1,
      }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '680px' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.5 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.375rem 0.875rem',
            borderRadius: '100px',
            border: '1px solid rgba(0, 212, 255, 0.3)',
            background: 'rgba(0, 212, 255, 0.06)',
            marginBottom: '1.75rem',
          }}
        >
          <span style={{ fontSize: 8, color: '#00D4FF' }}>●</span>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#00D4FF', letterSpacing: '0.06em' }}>
            READY WHEN YOU ARE
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: 'clamp(2.25rem, 5vw, 4rem)',
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: '-0.025em',
            color: '#E2E8F0',
            marginBottom: '1.5rem',
          }}
        >
          Let INVICTIA Qualify
          <br />
          <span style={{
            background: 'linear-gradient(135deg, #00D4FF 0%, #8B5CF6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Your Next Client
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.6 }}
          style={{
            fontSize: '1.125rem',
            color: '#64748B',
            lineHeight: 1.7,
            marginBottom: '2.5rem',
            maxWidth: '500px',
            margin: '0 auto 2.5rem',
          }}
        >
          Book a free 30-minute strategy call. We'll show you exactly how INVICTIA
          works for your agency's niche, offer, and current lead flow.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a
            href="mailto:demo@invictia.ai"
            id="final-cta-primary"
            className="btn-primary"
            style={{ fontSize: '1rem', padding: '1rem 2.25rem' }}
          >
            Book a Free Demo
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="#how-it-works"
            id="final-cta-secondary"
            className="btn-ghost"
            style={{ fontSize: '1rem', padding: '1rem 2.25rem' }}
          >
            See How It Works
          </a>
        </motion.div>

        {/* Micro social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          style={{
            marginTop: '3rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            color: '#334155',
            fontSize: '0.8rem',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
          No commitment required · Free 30-min call · Setup in under a week
        </motion.div>
      </div>
    </section>
  )
}
