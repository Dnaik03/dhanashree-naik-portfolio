// ============================================================
//  App.tsx — page shell, intro timeline, and case-study routing
// ============================================================
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useTheme } from './hooks/useTheme'
import { getProject } from './data/projectsData'
import type { Phase } from './types'
import Cursor from './components/Cursor'
import Header from './components/Header'
import LampCord from './components/LampCord'
import Preloader from './components/Preloader'
import Hero from './components/Hero'
import Work from './components/Work'
import Experience from './components/Experience'
import About from './components/About'
import Skills from './components/Skills'
import Beyond from './components/Beyond'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingConnect from './components/FloatingConnect'

const CaseStudy = lazy(() => import('./components/CaseStudy'))

// Intro timing in seconds (0.0–2.0s)
const TIMING = { expand: 0.5, burst: 1.5, done: 2.0 } as const

function getSlugFromUrl(): string | null {
  const slug = new URLSearchParams(window.location.search).get('case')
  return slug && getProject(slug) ? slug : null
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export default function App() {
  const { theme, toggle } = useTheme()
  const [phase, setPhase] = useState<Phase>(() =>
    prefersReducedMotion() ? 'done' : 'logo',
  )
  const [caseSlug, setCaseSlug] = useState<string | null>(getSlugFromUrl)
  const pushedHistory = useRef(false)

  // ---- Intro sequence ----
  useEffect(() => {
    if (prefersReducedMotion()) {
      setPhase('done')
      return
    }

    const expandTimer = window.setTimeout(() => {
      setPhase('expand')
    }, TIMING.expand * 1000)

    const burstTimer = window.setTimeout(() => {
      setPhase('burst')
    }, TIMING.burst * 1000)

    const doneTimer = window.setTimeout(() => {
      setPhase('done')
    }, TIMING.done * 1000)

    return () => {
      window.clearTimeout(expandTimer)
      window.clearTimeout(burstTimer)
      window.clearTimeout(doneTimer)
    }
  }, [])

  // ---- Case study open / switch / close ----
  const openCase = useCallback((slug: string) => {
    const params = new URLSearchParams(window.location.search)
    const nextUrl = `?case=${encodeURIComponent(slug)}`

    if (params.get('case')) {
      window.history.replaceState({}, '', nextUrl)
    } else {
      window.history.pushState({}, '', nextUrl)
      pushedHistory.current = true
    }
    setCaseSlug(slug)
  }, [])

  const closeCase = useCallback(() => {
    if (pushedHistory.current) {
      pushedHistory.current = false
      window.history.back()
    } else {
      window.history.replaceState({}, '', window.location.pathname)
      setCaseSlug(null)
    }
  }, [])

  // Browser Back / Forward
  useEffect(() => {
    const onPopState = () => setCaseSlug(getSlugFromUrl())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  // Re-measure canvases when returning from a case study
  useEffect(() => {
    if (!caseSlug) {
      window.dispatchEvent(new Event('resize'))
    }
  }, [caseSlug])

  const revealed = phase === 'burst' || phase === 'done'

  return (
    <>
      <Cursor />
      <Header visible={revealed} theme={theme} onToggleTheme={toggle} />
      <LampCord theme={theme} onToggle={toggle} visible={revealed} />
      <Preloader phase={phase} />

      <main id="main-content">
        <Hero phase={phase} theme={theme} />
        <Work onOpen={openCase} />
        <Experience />
        <About />
        <Skills />
        <Beyond />
        <Contact />
      </main>

      <Footer />
      <FloatingConnect />

      <Suspense fallback={null}>
        <AnimatePresence>
          {caseSlug && (
            <CaseStudy
              key="case"
              slug={caseSlug}
              onClose={closeCase}
              onSwitch={openCase}
            />
          )}
        </AnimatePresence>
      </Suspense>
    </>
  )
}