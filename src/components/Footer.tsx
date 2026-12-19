// ============================================================
//  Footer.tsx — luxury brushed-gold architectural footer with
//  center-aligned section icons + "Waiting for you at the top"
//  on the same row, "@2026 Dhanashree Naik", and full-footer
//  gold-to-dot ascend toward the portrait
// ============================================================
import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import DNLogo from './DNLogo'
import Magnetic from './Magnetic'

export const ASCEND_TO_PORTRAIT_EVENT = 'portfolio:ascend-to-portrait'

interface SectionIconLink {
  label: string
  href: string
  icon: React.ReactNode
}

const sectionIcons: SectionIconLink[] = [
  {
    label: 'Home',
    href: '#home',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V20h14V9.5" />
      </svg>
    ),
  },
  {
    label: 'Work',
    href: '#work',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="7" height="7" rx="1.5" />
        <rect x="14" y="4" width="7" height="7" rx="1.5" />
        <rect x="3" y="15" width="7" height="6" rx="1.5" />
        <rect x="14" y="15" width="7" height="6" rx="1.5" />
      </svg>
    ),
  },
  {
    label: 'About',
    href: '#about',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" />
      </svg>
    ),
  },
  {
    label: 'Experience',
    href: '#experience',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="13" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    label: 'Skills',
    href: '#skills',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2 2 7l10 5 10-5-10-5Z" />
        <path d="m2 17 10 5 10-5" />
        <path d="m2 12 10 5 10-5" />
      </svg>
    ),
  },
  {
    label: 'Beyond',
    href: '#beyond',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z" />
      </svg>
    ),
  },
]

interface GoldAscendDot {
  x: number
  y: number
  targetX: number
  vy: number
  radius: number
  color: string
  alpha: number
  delay: number
  phase: number
  wobbleAmp: number
}

const GOLD_PALETTE = ['#e8cf96', '#d6b16a', '#c89d5c', '#b58742', '#fff4d6', '#14110e']

function GoldDissolveCanvas({
  active,
  footerRef,
  onComplete,
}: {
  active: boolean
  footerRef: React.RefObject<HTMLElement | null>
  onComplete: () => void
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useEffect(() => {
    const footerEl = footerRef.current
    if (!active || !footerEl) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const vw = window.innerWidth
    const vh = window.innerHeight
    const rect = footerEl.getBoundingClientRect()

    canvas.width = vw * dpr
    canvas.height = vh * dpr
    canvas.style.width = `${vw}px`
    canvas.style.height = `${vh}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const cols = Math.max(18, Math.floor(rect.width / 26))
    const rows = Math.max(5, Math.floor(rect.height / 24))
    const cellW = rect.width / cols
    const cellH = rect.height / rows

    const portraitTargetX = vw > 900 ? vw * 0.72 : vw * 0.5
    const portraitTargetY = vh * 0.24

    const dots: GoldAscendDot[] = []
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const jitterX = (Math.random() - 0.5) * cellW * 0.75
        const jitterY = (Math.random() - 0.5) * cellH * 0.75
        const startX = rect.left + (c + 0.5) * cellW + jitterX
        const startY = Math.min(vh - 6, Math.max(24, rect.top + (r + 0.5) * cellH + jitterY))

        const isInkSpec = (r + c) % 19 === 0
        const color = isInkSpec
          ? GOLD_PALETTE[GOLD_PALETTE.length - 1]
          : GOLD_PALETTE[(r * 3 + c) % (GOLD_PALETTE.length - 1)]

        dots.push({
          x: startX,
          y: startY,
          targetX: portraitTargetX + (Math.random() - 0.5) * 190,
          vy: 7.5 + Math.random() * 6.5,
          radius: isInkSpec ? 2.2 : 2.6 + Math.random() * 3.2,
          color,
          alpha: 0.95,
          delay: (rows - r) * 0.025 + Math.random() * 0.16,
          phase: Math.random() * Math.PI * 2,
          wobbleAmp: 1.2 + Math.random() * 2.4,
        })
      }
    }

    let rafId = 0
    const startTime = performance.now()
    const totalDuration = 1450

    const render = (now: number) => {
      const elapsed = now - startTime
      const globalProgress = Math.min(1, elapsed / totalDuration)

      ctx.clearRect(0, 0, vw, vh)

      const veilAlpha = Math.max(0, 0.92 * (1 - globalProgress * 1.45))
      if (veilAlpha > 0.01 && rect.top < vh) {
        const grad = ctx.createLinearGradient(0, rect.top, 0, rect.bottom)
        grad.addColorStop(0, `rgba(220, 192, 137, ${veilAlpha})`)
        grad.addColorStop(0.5, `rgba(200, 157, 92, ${veilAlpha})`)
        grad.addColorStop(1, `rgba(181, 135, 66, ${veilAlpha})`)
        ctx.fillStyle = grad
        ctx.fillRect(0, Math.max(0, rect.top), vw, Math.min(vh, rect.bottom) - Math.max(0, rect.top))
      }

      let anyAlive = false
      for (const d of dots) {
        const tSec = elapsed / 1000 - d.delay
        if (tSec < 0) {
          anyAlive = true
          ctx.beginPath()
          ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2)
          ctx.fillStyle = d.color
          ctx.globalAlpha = d.alpha
          ctx.fill()
          continue
        }

        d.y -= d.vy * (1 + tSec * 1.35)
        const pullFactor = Math.min(0.045, tSec * 0.025)
        d.x += (d.targetX - d.x) * pullFactor + Math.sin(now * 0.008 + d.phase) * d.wobbleAmp

        const distToPortrait = Math.hypot(d.x - portraitTargetX, d.y - portraitTargetY)
        const nearPortrait = distToPortrait < 130 && d.y < vh * 0.55

        const fadeOut = d.y < 12 ? Math.max(0, (d.y + 40) / 52) : 1
        d.alpha = Math.max(0, (1 - globalProgress * 0.85) * fadeOut)

        if (d.y > -24 && d.alpha > 0.02) {
          anyAlive = true
          const r = nearPortrait ? d.radius * 0.82 : d.radius
          ctx.beginPath()
          ctx.arc(d.x, d.y, r, 0, Math.PI * 2)
          ctx.fillStyle = d.color
          ctx.globalAlpha = d.alpha
          ctx.fill()
        }
      }

      ctx.globalAlpha = 1

      if (anyAlive && elapsed < totalDuration + 250) {
        rafId = requestAnimationFrame(render)
      } else {
        ctx.clearRect(0, 0, vw, vh)
        onCompleteRef.current()
      }
    }

    rafId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(rafId)
  }, [active, footerRef])

  if (!active) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[65]"
    />
  )
}

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null)
  const [hoverTop, setHoverTop] = useState(false)
  const [ascending, setAscending] = useState(false)
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 220, damping: 28 })

  const handleAscendComplete = useCallback(() => {
    setAscending(false)
  }, [])

  const handleAscendToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!prefersReducedMotion) {
      setAscending(true)
    }
    window.dispatchEvent(new CustomEvent(ASCEND_TO_PORTRAIT_EVENT))
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer
      ref={footerRef}
      itemScope
      itemType="https://schema.org/WPFooter"
      className="relative overflow-hidden border-t border-[#14110E]/15 px-6 py-12 text-[#14110E] md:px-16 md:py-14"
      style={{
        background: 'linear-gradient(145deg, #dcc089 0%, #c89d5c 48%, #b58742 100%)',
        boxShadow: 'inset 0 1px 0 rgba(255, 250, 240, 0.55)',
      }}
    >
      <GoldDissolveCanvas
        active={ascending}
        footerRef={footerRef}
        onComplete={handleAscendComplete}
      />

      <motion.div
        animate={{ opacity: ascending ? 0 : 1, y: ascending ? -10 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #fff8e7 0%, transparent 70%)' }}
        />

        <div className="relative mx-auto max-w-[1140px]">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="flex items-center gap-3.5 self-start lg:self-auto">
              <div className="grid h-11 w-11 place-items-center rounded-2xl border border-[#14110E]/15 bg-[#14110E]/[0.06]">
                <DNLogo size={26} />
              </div>
              <div>
                <p className="font-display text-[21px] font-medium leading-tight tracking-[-0.01em] text-[#14110E]">
                  Dhanashree Naik
                </p>
                <p className="text-[12px] text-[#14110E]/85">
                  Designed &amp; engineered with intention.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[#14110E]/15 bg-[#14110E]/[0.06] p-1.5 backdrop-blur-xs">
              <nav aria-label="Footer portfolio sections" className="flex items-center gap-1">
                {sectionIcons.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-label={item.label}
                    title={item.label}
                    data-cursor={item.label.toUpperCase()}
                    className="grid h-9 w-9 place-items-center rounded-full text-[#14110E]/85 transition-colors hover:bg-[#14110E] hover:text-[#FAF6EE]"
                  >
                    {item.icon}
                  </a>
                ))}
              </nav>

              <span className="h-5 w-px bg-[#14110E]/15" aria-hidden="true" />

              <Magnetic strength={0.16}>
                <button
                  type="button"
                  onClick={handleAscendToTop}
                  onPointerEnter={() => setHoverTop(true)}
                  onPointerLeave={() => setHoverTop(false)}
                  onFocus={() => setHoverTop(true)}
                  onBlur={() => setHoverTop(false)}
                  data-cursor="TOP"
                  aria-label="Scroll back to top of portfolio"
                  className="group relative inline-flex items-center gap-2.5 rounded-full bg-[#14110E] py-1.5 pl-2 pr-4 text-[12.5px] font-medium text-[#FAF6EE] shadow-[0_10px_24px_rgba(20,17,14,0.2)] transition-transform duration-300 hover:scale-[1.02]"
                >
                  <span className="relative grid h-7 w-7 place-items-center">
                    <svg className="h-7 w-7 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                      <circle
                        cx="18"
                        cy="18"
                        r="15"
                        fill="none"
                        stroke="#FAF6EE"
                        strokeOpacity="0.2"
                        strokeWidth="2"
                      />
                      <motion.circle
                        cx="18"
                        cy="18"
                        r="15"
                        fill="none"
                        stroke="#E5C07B"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        style={{ pathLength: smoothProgress }}
                      />
                    </svg>
                    <motion.span
                      animate={{ y: hoverTop ? -2 : 0 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                      className="absolute text-[12px] leading-none text-[#E5C07B]"
                    >
                      ↑
                    </motion.span>
                  </span>
                  <span>Waiting for you at the top</span>
                </button>
              </Magnetic>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#14110E]/15 pt-4 text-[11px] font-medium tracking-[0.2em] text-[#14110E]/85 uppercase">
            <small className="text-[11px] tracking-[0.2em]">&copy; 2026 Dhanashree Naik</small>
            <address className="not-italic">Nagpur, India</address>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}