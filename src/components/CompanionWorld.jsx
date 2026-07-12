import React, { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'

// Lazy-load the 3D world in its compact form
const InvictiaWorld = lazy(() => import('./three/InvictiaWorld'))

export default function CompanionWorld() {
  return (
    /*
     * SCROLL BEHAVIOR — Option A (chosen for performance):
     * The companion world is a small orbiting version of the hero scene that
     * appears fixed in the bottom-right corner as the user scrolls past the hero.
     *
     * Option A tradeoff vs Option B:
     * - Option A: Independent scroll + fixed element. No jank, no camera sync
     *   needed. Works well on mid/low-end devices. Slight discontinuity between
     *   hero and companion (different Canvas instance, but same scene logic).
     * - Option B: Camera transitions per section. More cinematic but requires
     *   scroll-to-camera sync which causes frame budget overruns on mobile.
     *   Implementation complexity ~5× higher. Not recommended for this use case.
     *
     * The companion uses `compact={true}` prop which disables:
     * - Ambient particles
     * - Star field
     * - Reduces bloom intensity
     * This keeps the corner canvas lightweight.
     */
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.5, y: 20 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="companion-world"
      title="INVICTIA — drag to rotate"
    >
      <Suspense fallback={
        <div style={{
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle, #00D4FF0A 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
      }>
        <InvictiaWorld compact={true} />
      </Suspense>
    </motion.div>
  )
}
