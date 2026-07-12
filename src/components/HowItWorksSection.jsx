import React, { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'

// Lazy-load for performance
const InvictiaWorld = lazy(() => import('./three/InvictiaWorld'))

const steps = [
  {
    id: 'lead-in',
    number: '01',
    title: 'Lead Arrives',
    description:
      'A prospect submits a form, sends a DM, or clicks your ad. INVICTIA\'s AI captures them instantly across every channel — no waiting, no missed messages.',
    icon: '📥',
    color: '#00D4FF',
  },
  {
    id: 'ai-gate',
    number: '02',
    title: 'AI Qualifies Instantly',
    description:
      'In under 90 seconds, INVICTIA asks the right qualifying questions — budget, timeline, pain points — and scores the lead. Junk filtered, hot leads flagged.',
    icon: '🤖',
    color: '#8B5CF6',
  },
  {
    id: 'booking',
    number: '03',
    title: 'Auto-Books the Call',
    description:
      'Qualified leads are routed directly to your calendar. INVICTIA sends confirmation, reminders, and pre-call prep — all without your team lifting a finger.',
    icon: '📅',
    color: '#00D4FF',
  },
  {
    id: 'summary',
    number: '04',
    title: 'Summary Delivered',
    description:
      'Before the call starts, your team receives a full AI summary: lead profile, qualification score, pain points, and suggested talking points. Walk in ready to close.',
    icon: '📊',
    color: '#8B5CF6',
  },
]

const stepVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      style={{
        padding: '7rem 1.5rem',
        position: 'relative',
        background: 'linear-gradient(180deg, #070C18 0%, #0A0F1E 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        right: '-10%',
        top: '10%',
        width: '50vw',
        height: '80%',
        background: 'radial-gradient(ellipse, #8B5CF608 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '5rem' }}
        >
          <span style={{
            display: 'inline-block',
            padding: '0.3rem 0.875rem',
            borderRadius: '100px',
            border: '1px solid rgba(0, 212, 255, 0.3)',
            background: 'rgba(0, 212, 255, 0.06)',
            fontSize: '0.7rem',
            fontWeight: 700,
            color: '#00D4FF',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}>
            How It Works
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: '#E2E8F0',
            lineHeight: 1.15,
          }}>
            From Traffic to Booked Call.{' '}
            <span style={{
              background: 'linear-gradient(135deg, #00D4FF, #8B5CF6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Automated.
            </span>
          </h2>
        </motion.div>

        {/* Steps + 3D scene */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center',
        }}
          className="hiw-grid"
        >
          {/* Steps list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                custom={i}
                variants={stepVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                style={{
                  display: 'flex',
                  gap: '1.25rem',
                  alignItems: 'flex-start',
                  position: 'relative',
                }}
              >
                {/* Number + vertical line */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    border: `2px solid ${step.color}55`,
                    background: `${step.color}10`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.125rem',
                    fontWeight: 900,
                    color: step.color,
                    flexShrink: 0,
                    boxShadow: `0 0 12px ${step.color}22`,
                  }}>
                    {step.number}
                  </div>
                  {i < steps.length - 1 && (
                    <div style={{
                      width: 1,
                      height: 28,
                      background: `linear-gradient(180deg, ${step.color}44, transparent)`,
                      marginTop: 4,
                    }} />
                  )}
                </div>

                {/* Content */}
                <div style={{ paddingTop: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '1.125rem' }}>{step.icon}</span>
                    <h3 style={{
                      fontSize: '1.0625rem',
                      fontWeight: 700,
                      color: '#CBD5E1',
                    }}>
                      {step.title}
                    </h3>
                  </div>
                  <p style={{
                    fontSize: '0.9375rem',
                    color: '#475569',
                    lineHeight: 1.65,
                  }}>
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 3D mini world (compact) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              height: '480px',
              borderRadius: '24px',
              overflow: 'hidden',
              background: 'rgba(5, 8, 16, 0.8)',
              border: '1px solid rgba(0, 212, 255, 0.12)',
              boxShadow: '0 0 60px rgba(0, 212, 255, 0.06)',
            }}
          >
            <Suspense fallback={
              <div style={{
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle at center, #00D4FF08 0%, transparent 70%)',
              }} />
            }>
              <InvictiaWorld compact />
            </Suspense>
            {/* Frosted overlay label */}
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '1rem 1.25rem',
              background: 'linear-gradient(180deg, transparent, rgba(5, 8, 16, 0.85))',
              fontSize: '0.8rem',
              color: '#475569',
              textAlign: 'center',
            }}>
              ↔ Drag to rotate · Hover objects for details
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hiw-grid {
            grid-template-columns: 1fr !important;
          }
          .hiw-grid > div:last-child {
            height: 320px !important;
          }
        }
      `}</style>
    </section>
  )
}
