import React, { useRef, useState } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'

// ---- Mock dashboard data ----
const metrics = [
  { label: 'Leads Qualified', value: '1,284', delta: '+18%', color: '#00D4FF' },
  { label: 'Calls Booked',    value: '342',   delta: '+31%', color: '#8B5CF6' },
  { label: 'Close Rate',      value: '38%',   delta: '+12%', color: '#00D4FF' },
]

const chartBars = [
  { label: 'Mon', value: 0.55, color: '#00D4FF' },
  { label: 'Tue', value: 0.72, color: '#8B5CF6' },
  { label: 'Wed', value: 0.88, color: '#00D4FF' },
  { label: 'Thu', value: 0.65, color: '#8B5CF6' },
  { label: 'Fri', value: 0.95, color: '#00D4FF' },
  { label: 'Sat', value: 0.42, color: '#8B5CF6' },
  { label: 'Sun', value: 0.38, color: '#00D4FF' },
]

const leads = [
  { name: 'Marcus T.', score: 94, status: 'Booked', channel: 'Meta Ads' },
  { name: 'Sofia R.',  score: 88, status: 'Booked', channel: 'Google' },
  { name: 'Jake M.',   score: 71, status: 'Nurture', channel: 'Organic' },
  { name: 'Priya K.',  score: 97, status: 'Booked', channel: 'Meta Ads' },
  { name: 'Tom W.',    score: 34, status: 'Filtered', channel: 'Direct' },
]

function ScoreBadge({ score }) {
  const color = score >= 80 ? '#00D4FF' : score >= 60 ? '#F59E0B' : '#EF4444'
  return (
    <span style={{
      padding: '2px 8px',
      borderRadius: 100,
      fontSize: '0.7rem',
      fontWeight: 700,
      color,
      background: `${color}18`,
      border: `1px solid ${color}33`,
    }}>
      {score}
    </span>
  )
}

function StatusBadge({ status }) {
  const map = {
    Booked:   '#00D4FF',
    Nurture:  '#F59E0B',
    Filtered: '#64748B',
  }
  const color = map[status] || '#64748B'
  return (
    <span style={{
      padding: '2px 8px',
      borderRadius: 100,
      fontSize: '0.7rem',
      fontWeight: 600,
      color,
      background: `${color}12`,
      border: `1px solid ${color}25`,
    }}>
      {status}
    </span>
  )
}

// ---- 3D-tilted CSS dashboard mock ----
function DashboardMock() {
  const containerRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [8, -8])
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10])

  const springRotateX = useSpring(rotateX, { stiffness: 150, damping: 25 })
  const springRotateY = useSpring(rotateY, { stiffness: 150, damping: 25 })

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px', cursor: 'default', width: '100%' }}
    >
      <motion.div
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: 'preserve-3d',
          borderRadius: 16,
          overflow: 'hidden',
          border: `1px solid ${isHovered ? 'rgba(0, 212, 255, 0.35)' : 'rgba(0, 212, 255, 0.15)'}`,
          background: 'rgba(6, 13, 31, 0.95)',
          backdropFilter: 'blur(20px)',
          boxShadow: isHovered
            ? '0 30px 80px rgba(0,0,0,0.6), 0 0 40px rgba(0,212,255,0.12)'
            : '0 20px 60px rgba(0,0,0,0.4), 0 0 20px rgba(0,212,255,0.06)',
          transition: 'border-color 0.3s, box-shadow 0.3s',
        }}
      >
        {/* Dashboard header */}
        <div style={{
          padding: '1rem 1.25rem',
          borderBottom: '1px solid rgba(0, 212, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(0, 212, 255, 0.03)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#00D4FF', boxShadow: '0 0 8px #00D4FF' }} />
            <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#00D4FF', letterSpacing: '0.08em' }}>
              INVICTIA · LIVE DASHBOARD
            </span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['#FF5F57', '#FEBC2E', '#28C840'].map((c, i) => (
              <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.7 }} />
            ))}
          </div>
        </div>

        <div style={{ padding: '1.25rem' }}>
          {/* Metrics row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1.25rem' }}>
            {metrics.map((m) => (
              <div key={m.label} style={{
                borderRadius: 10,
                padding: '0.75rem',
                background: 'rgba(13, 21, 38, 0.8)',
                border: `1px solid ${m.color}20`,
              }}>
                <div style={{ fontSize: '0.65rem', color: '#475569', fontWeight: 600, letterSpacing: '0.04em', marginBottom: 4 }}>
                  {m.label.toUpperCase()}
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: m.color, lineHeight: 1 }}>
                  {m.value}
                </div>
                <div style={{ fontSize: '0.65rem', color: '#22C55E', marginTop: 2, fontWeight: 600 }}>
                  {m.delta} this month
                </div>
              </div>
            ))}
          </div>

          {/* Bar chart */}
          <div style={{
            borderRadius: 10,
            padding: '0.875rem',
            background: 'rgba(13, 21, 38, 0.8)',
            border: '1px solid rgba(0,212,255,0.08)',
            marginBottom: '1.25rem',
          }}>
            <div style={{ fontSize: '0.65rem', color: '#475569', fontWeight: 700, letterSpacing: '0.04em', marginBottom: '0.75rem' }}>
              LEADS QUALIFIED / DAY
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: 64 }}>
              {chartBars.map((bar) => (
                <div key={bar.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, height: '100%' }}>
                  <div style={{ flex: 1, width: '100%', display: 'flex', alignItems: 'flex-end' }}>
                    <motion.div
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                      style={{
                        width: '100%',
                        height: `${bar.value * 100}%`,
                        background: `linear-gradient(180deg, ${bar.color} 0%, ${bar.color}44 100%)`,
                        borderRadius: '3px 3px 0 0',
                        transformOrigin: 'bottom',
                        boxShadow: `0 0 6px ${bar.color}44`,
                      }}
                    />
                  </div>
                  <span style={{ fontSize: '0.55rem', color: '#334155', fontWeight: 600 }}>{bar.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Lead table */}
          <div style={{
            borderRadius: 10,
            background: 'rgba(13, 21, 38, 0.8)',
            border: '1px solid rgba(0,212,255,0.08)',
            overflow: 'hidden',
          }}>
            <div style={{ padding: '0.625rem 0.875rem', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.65rem', color: '#475569', fontWeight: 700, letterSpacing: '0.04em' }}>RECENT LEADS</span>
              <span style={{ fontSize: '0.65rem', color: '#00D4FF', fontWeight: 600 }}>View all →</span>
            </div>
            {leads.map((lead, i) => (
              <div key={lead.name} style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto auto auto',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 0.875rem',
                borderBottom: i < leads.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none',
              }}>
                <span style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 600 }}>{lead.name}</span>
                <ScoreBadge score={lead.score} />
                <StatusBadge status={lead.status} />
                <span style={{ fontSize: '0.6rem', color: '#334155', fontWeight: 500 }}>{lead.channel}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function DashboardSection() {
  return (
    <section
      id="dashboard"
      style={{
        padding: '7rem 1.5rem',
        position: 'relative',
        background: 'linear-gradient(180deg, #0A0F1E 0%, #070C18 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        width: '60%',
        height: '60%',
        background: 'radial-gradient(ellipse, #00D4FF05 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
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
            The Dashboard
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: '#E2E8F0',
            lineHeight: 1.15,
            marginBottom: '1rem',
          }}>
            Full Visibility Into Every Lead.{' '}
            <span style={{
              background: 'linear-gradient(135deg, #00D4FF, #8B5CF6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              In Real Time.
            </span>
          </h2>
          <p style={{ color: '#64748B', fontSize: '1.0625rem', maxWidth: '520px', margin: '0 auto' }}>
            INVICTIA's dashboard gives you a live feed of every lead qualified, scored, and booked.
            Hover to explore — it even tilts.
          </p>
        </motion.div>

        {/* Dashboard mock */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <DashboardMock />
        </motion.div>
      </div>
    </section>
  )
}
