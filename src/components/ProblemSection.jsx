import React from 'react'
import { motion } from 'framer-motion'

const problems = [
  {
    id: 'unqualified',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
    ),
    stat: '60%',
    statLabel: 'of your team\'s time wasted',
    headline: 'Unqualified Leads Kill Productivity',
    description:
      'Your sales team spends the majority of their week chasing prospects who were never going to close. Every unqualified call is a booked call that didn\'t happen.',
    color: '#00D4FF',
  },
  {
    id: 'weekend',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="18" rx="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
        <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    stat: '40%',
    statLabel: 'of leads arrive on weekends',
    headline: 'Weekend Leads Go Cold — Silently',
    description:
      'A prospect fills out your form at 11 PM Saturday. By the time your team responds Monday morning, they\'ve already signed with your competitor who called them back in 3 minutes.',
    color: '#8B5CF6',
  },
  {
    id: 'visibility',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="1.5">
        <path d="M3 3l18 18"/>
        <path d="M10.58 10.58a2 2 0 002.83 2.83"/>
        <path d="M9.36 5.17A10 10 0 0121.54 12c-.44.89-1 1.73-1.65 2.48"/>
        <path d="M2.46 12A10 10 0 0014.83 19.82"/>
      </svg>
    ),
    stat: '0',
    statLabel: 'visibility without AI',
    headline: 'Zero Visibility Into What Converts',
    description:
      'You\'re paying for ads but have no idea which traffic source produces your best clients. Without qualification data, every budget decision is a guess.',
    color: '#00D4FF',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function ProblemSection() {
  return (
    <section
      id="features"
      style={{
        padding: '7rem 1.5rem',
        position: 'relative',
        background: 'linear-gradient(180deg, #050810 0%, #070C18 50%, #050810 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Top edge glow */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '60%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, #00D4FF44, transparent)',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Section header */}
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
            border: '1px solid rgba(139, 92, 246, 0.3)',
            background: 'rgba(139, 92, 246, 0.06)',
            fontSize: '0.7rem',
            fontWeight: 700,
            color: '#8B5CF6',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}>
            The Problem
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            color: '#E2E8F0',
            marginBottom: '1rem',
          }}>
            Every Hour Without INVICTIA
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #00D4FF, #8B5CF6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Costs You Clients
            </span>
          </h2>
          <p style={{ color: '#64748B', fontSize: '1.0625rem', maxWidth: '520px', margin: '0 auto' }}>
            SMMA agencies using manual qualification lose deals daily to faster, smarter competitors.
          </p>
        </motion.div>

        {/* Problem cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {problems.map((problem) => (
            <motion.div
              key={problem.id}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              style={{
                position: 'relative',
                borderRadius: '16px',
                padding: '2rem',
                background: 'rgba(13, 21, 38, 0.6)',
                backdropFilter: 'blur(16px)',
                border: `1px solid ${problem.color}22`,
                overflow: 'hidden',
                cursor: 'default',
                transition: 'border-color 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = problem.color + '55'
                e.currentTarget.style.boxShadow = `0 0 30px ${problem.color}15`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = problem.color + '22'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Subtle corner glow */}
              <div style={{
                position: 'absolute',
                top: -40,
                right: -40,
                width: 120,
                height: 120,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${problem.color}12 0%, transparent 70%)`,
                pointerEvents: 'none',
              }} />

              {/* Icon */}
              <div style={{
                width: 52,
                height: 52,
                borderRadius: 12,
                background: `${problem.color}10`,
                border: `1px solid ${problem.color}30`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem',
              }}>
                {problem.icon}
              </div>

              {/* Stat */}
              <div style={{
                fontSize: '2.5rem',
                fontWeight: 900,
                letterSpacing: '-0.03em',
                background: `linear-gradient(135deg, ${problem.color}, ${problem.color}99)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1,
                marginBottom: '0.25rem',
              }}>
                {problem.stat}
              </div>
              <div style={{
                fontSize: '0.75rem',
                color: '#475569',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '1rem',
              }}>
                {problem.statLabel}
              </div>

              <h3 style={{
                fontSize: '1.125rem',
                fontWeight: 700,
                color: '#CBD5E1',
                marginBottom: '0.75rem',
                lineHeight: 1.3,
              }}>
                {problem.headline}
              </h3>
              <p style={{
                fontSize: '0.9375rem',
                color: '#475569',
                lineHeight: 1.65,
              }}>
                {problem.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
