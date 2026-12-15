// ============================================================
//  App.tsx — page shell, intro timeline, and case-study routing
//
//  • The GSAP timeline moves `phase` through the intro stages (see types.ts).
//  • Opening a case study shows it as a full-screen layer ON TOP of the page
//    (the page underneath stays mounted, so your scroll position and the
//    particle portrait are exactly as you left them when you go back).
//  • The URL becomes  /?case=<slug>  so the browser Back button works.
// ============================================================
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { useTheme } from './hooks/useTheme'
import { getProject } from './data/projectsData'
import type { Phase } from './types'
import Cursor from './components/Cursor'
import Header from './components/Header'
import LampCord from './components/LampCord'
import Preloader from './components/Preloader'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import CaseStudy from './components/CaseStudy'
import Experience from './components/Experience'
import Beyond from './components/Beyond'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'


// Intro timing in seconds (matches the 0.0–1.8s spec)
const TIMING = { expand: 0.7, burst: 1.3, done: 1.8 }

const slugFromUrl = () => {
  const slug = new URLSearchParams(window.location.search).get('case')
  return getProject(slug) ? slug : null
}

export default function App() {
  const { theme, toggle } = useTheme()
  const [phase, setPhase] = useState<Phase>('logo')
  const [caseSlug, setCaseSlug] = useState<string | null>(slugFromUrl)
  const pushed = useRef(false) // did WE push a history entry? (decides how "Back" works)

  // ---- Intro sequence (GSAP timeline) ----
  useEffect(() => {
    const tl = gsap.timeline()
    tl.call(() => setPhase('expand'), [], TIMING.expand)
      .call(() => setPhase('burst'), [], TIMING.burst)
      .call(() => setPhase('done'), [], TIMING.done)
    return () => {
      tl.kill()
    }
  }, [])

  // ---- Case study open / switch / close ----
  const openCase = useCallback((slug: string) => {
    const url = `?case=${slug}`
    if (new URLSearchParams(window.location.search).get('case')) {
      window.history.replaceState({}, '', url) // switching between case studies
    } else {
      window.history.pushState({}, '', url)
      pushed.current = true
    }
    setCaseSlug(slug)
  }, [])

  const closeCase = useCallback(() => {
    if (pushed.current) {
      pushed.current = false
      window.history.back() // popstate below clears the state
    } else {
      window.history.replaceState({}, '', window.location.pathname)
      setCaseSlug(null)
    }
  }, [])

  // Browser Back / Forward
  useEffect(() => {
    const onPop = () => setCaseSlug(slugFromUrl())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // When returning from a case study, make the portrait canvas re-measure itself
  useEffect(() => {
    if (!caseSlug) window.dispatchEvent(new Event('resize'))
  }, [caseSlug])

  // Header + lamp appear together with the hero text
  const revealed = phase === 'burst' || phase === 'done'

  return (
    <>
      <Cursor />
      <Header visible={revealed} />
      <LampCord theme={theme} onToggle={toggle} visible={revealed} />
      <Preloader phase={phase} />

      <main>
        <Hero phase={phase} theme={theme} />
        <About />
        <Work onOpen={openCase} />
        <Experience />
        <Skills />
        <Beyond />
        <Contact />
      </main>
      <Footer />

      <AnimatePresence>
        {caseSlug && <CaseStudy key="case" slug={caseSlug} onClose={closeCase} onSwitch={openCase} />}
      </AnimatePresence>
    </>
  )
}
