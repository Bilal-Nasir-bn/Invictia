import React, { useState, useEffect, lazy, Suspense } from 'react'
import { AnimatePresence } from 'framer-motion'

// Components — import directly (small)
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProblemSection from './components/ProblemSection'
import HowItWorksSection from './components/HowItWorksSection'
import DashboardSection from './components/DashboardSection'
import PricingSection from './components/PricingSection'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

// Companion world — lazy (3D, only shown after scroll)
const CompanionWorld = lazy(() => import('./components/CompanionWorld'))

// ---- Mobile / low-end detection ----
// We disable 3D on devices with fewer than 4 hardware threads
// or on screens narrower than 480px (typically low-end phones)
function shouldEnable3D() {
  if (typeof window === 'undefined') return false
  const isMobile = window.innerWidth < 480
  const isLowEnd = navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency < 4
  return !isMobile && !isLowEnd
}

export default function App() {
  const [showCompanion, setShowCompanion] = useState(false)
  const [can3D] = useState(shouldEnable3D)

  // ---- Scroll listener: show companion when hero is out of view ----
  useEffect(() => {
    if (!can3D) return

    const heroSection = document.getElementById('hero')
    if (!heroSection) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show companion when hero has scrolled out of view
        setShowCompanion(!entry.isIntersecting)
      },
      {
        threshold: 0.05, // trigger when <5% of hero is visible
      }
    )

    observer.observe(heroSection)
    return () => observer.disconnect()
  }, [can3D])

  return (
    <>
      <Navbar />

      <main>
        {/* Section 0: Hero with 3D world */}
        <HeroSection />

        {/* Section 1: Problem */}
        <ProblemSection />

        {/* Section 2: How It Works */}
        <HowItWorksSection />

        {/* Section 3: Dashboard preview */}
        <DashboardSection />

        {/* Section 4: Pricing */}
        <PricingSection />

        {/* Section 5: Final CTA */}
        <FinalCTA />
      </main>

      <Footer />

      {/*
       * COMPANION WORLD — Option A Scroll Behavior
       *
       * When the hero scrolls out of view, a compact version of the 3D world
       * appears fixed in the bottom-right corner. It stays visible as the user
       * reads the rest of the page, acting as a persistent brand element.
       *
       * This is Option A (chosen). See CompanionWorld.jsx for tradeoff notes
       * vs Option B (per-section camera transitions).
       *
       * Only rendered on capable devices (can3D check above).
       */}
      {can3D && (
        <Suspense fallback={null}>
          <AnimatePresence>
            {showCompanion && <CompanionWorld key="companion" />}
          </AnimatePresence>
        </Suspense>
      )}
    </>
  )
}
