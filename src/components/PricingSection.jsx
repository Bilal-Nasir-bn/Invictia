import React from 'react'
import { motion } from 'framer-motion'

const setupFeatures = [
  'Custom AI qualification script for your niche',
  'CRM & calendar integration (GoHighLevel, Calendly, HubSpot)',
  'Multi-channel lead capture (Meta, Google, organic, DM)',
  'Lead scoring model trained on your ideal client profile',
  'Dashboard setup & team onboarding',
  '30-day post-launch support',
]

const maintenanceFeatures = [
  'Monthly AI model retraining',
  'New integrations & channel updates',
  'Dashboard monitoring & alerts',
  'Priority support (24h response)',
]

function CheckIcon({ color = '#00D4FF' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
      <circle cx="8" cy="8" r="7" fill={`${color}18`} />
      <path d="M5 8l2 2 4-4" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function PricingSection() {
  return (
    <section
      id="pricing"
      style={{
        padding: '7rem 1.5rem',
        position: 'relative',
        background: 'linear-gradient(180deg, #070C18 0%, #050810 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Corner glow */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '60%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, #8B5CF644, transparent)',
      }} />

      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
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
            Pricing
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: '#E2E8F0',
            lineHeight: 1.15,
          }}>
            Simple, Transparent.{' '}
            <span style={{
              background: 'linear-gradient(135deg, #00D4FF, #8B5CF6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              No Surprises.
            </span>
          </h2>
        </motion.div>

        {/* Pricing cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '1.5rem',
          alignItems: 'start',
        }}
          className="pricing-grid"
        >
          {/* Setup Card — Primary */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0 }}
            whileHover={{ y: -4 }}
            style={{
              position: 'relative',
              borderRadius: 20,
              padding: '2.25rem',
              background: 'rgba(13, 21, 38, 0.7)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(0, 212, 255, 0.25)',
              boxShadow: '0 0 40px rgba(0, 212, 255, 0.08)',
              overflow: 'hidden',
              transition: 'border-color 0.3s, box-shadow 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.5)'
              e.currentTarget.style.boxShadow = '0 0 60px rgba(0, 212, 255, 0.15)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.25)'
              e.currentTarget.style.boxShadow = '0 0 40px rgba(0, 212, 255, 0.08)'
            }}
          >
            {/* Glow blobs */}
            <div style={{
              position: 'absolute',
              top: -60,
              right: -60,
              width: 180,
              height: 180,
              borderRadius: '50%',
              background: 'radial-gradient(circle, #00D4FF12 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            <div style={{
              position: 'absolute',
              bottom: -40,
              left: -40,
              width: 140,
              height: 140,
              borderRadius: '50%',
              background: 'radial-gradient(circle, #8B5CF610 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            {/* Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.375rem',
              padding: '0.3rem 0.75rem',
              borderRadius: 100,
              background: 'linear-gradient(135deg, #00D4FF22, #8B5CF622)',
              border: '1px solid #00D4FF33',
              marginBottom: '1.25rem',
            }}>
              <span style={{ fontSize: 6, color: '#00D4FF' }}>●</span>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#00D4FF', letterSpacing: '0.06em' }}>
                ONE-TIME SETUP
              </span>
            </div>

            <h3 style={{
              fontSize: '1.375rem',
              fontWeight: 800,
              color: '#E2E8F0',
              marginBottom: '0.5rem',
            }}>
              INVICTIA Setup
            </h3>
            <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '1.75rem', lineHeight: 1.5 }}>
              Full deployment of your AI qualification system, custom-built for your agency.
            </p>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.25rem', marginBottom: '2rem' }}>
              <span style={{ fontSize: '2.75rem', fontWeight: 900, color: '#E2E8F0', lineHeight: 1 }}>$1,000</span>
              <span style={{ color: '#475569', marginBottom: '0.25rem', fontSize: '0.875rem' }}>one-time</span>
            </div>

            {/* Features */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              {setupFeatures.map((f) => (
                <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem' }}>
                  <CheckIcon color="#00D4FF" />
                  <span style={{ fontSize: '0.9rem', color: '#94A3B8', lineHeight: 1.45 }}>{f}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              id="pricing-setup-cta"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Get Started with INVICTIA
            </a>
          </motion.div>

          {/* Maintenance Add-on Card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            whileHover={{ y: -4 }}
            style={{
              position: 'relative',
              borderRadius: 20,
              padding: '2.25rem',
              background: 'rgba(13, 21, 38, 0.5)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(139, 92, 246, 0.2)',
              boxShadow: '0 0 30px rgba(139, 92, 246, 0.06)',
              overflow: 'hidden',
              transition: 'border-color 0.3s, box-shadow 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.45)'
              e.currentTarget.style.boxShadow = '0 0 50px rgba(139, 92, 246, 0.12)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.2)'
              e.currentTarget.style.boxShadow = '0 0 30px rgba(139, 92, 246, 0.06)'
            }}
          >
            <div style={{
              position: 'absolute',
              top: -40,
              left: -40,
              width: 130,
              height: 130,
              borderRadius: '50%',
              background: 'radial-gradient(circle, #8B5CF610 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            {/* Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.375rem',
              padding: '0.3rem 0.75rem',
              borderRadius: 100,
              background: 'rgba(139, 92, 246, 0.12)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              marginBottom: '1.25rem',
            }}>
              <span style={{ fontSize: 6, color: '#8B5CF6' }}>●</span>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#8B5CF6', letterSpacing: '0.06em' }}>
                OPTIONAL ADD-ON
              </span>
            </div>

            <h3 style={{
              fontSize: '1.375rem',
              fontWeight: 800,
              color: '#E2E8F0',
              marginBottom: '0.5rem',
            }}>
              Maintenance
            </h3>
            <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '1.75rem', lineHeight: 1.5 }}>
              Keep your AI sharp as your market and offers evolve.
            </p>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.25rem', marginBottom: '2rem' }}>
              <span style={{ fontSize: '2.75rem', fontWeight: 900, color: '#E2E8F0', lineHeight: 1 }}>$29</span>
              <span style={{ color: '#475569', marginBottom: '0.25rem', fontSize: '0.875rem' }}>/month</span>
            </div>

            {/* Features */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              {maintenanceFeatures.map((f) => (
                <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.625rem' }}>
                  <CheckIcon color="#8B5CF6" />
                  <span style={{ fontSize: '0.9rem', color: '#94A3B8', lineHeight: 1.45 }}>{f}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              id="pricing-addon-cta"
              className="btn-ghost"
              style={{ width: '100%', justifyContent: 'center', borderColor: 'rgba(139,92,246,0.4)', color: '#8B5CF6' }}
            >
              Add to Setup
            </a>
          </motion.div>
        </div>

        {/* Trust note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            textAlign: 'center',
            color: '#334155',
            fontSize: '0.8rem',
            marginTop: '2rem',
          }}
        >
          No retainer traps. No hidden fees. One setup — runs forever.
        </motion.p>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .pricing-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
