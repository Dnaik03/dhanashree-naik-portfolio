// ============================================================
//  DNBot.tsx — the little geometric companion in the Contact section
//  • eyes follow your cursor (spring physics) and blink now and then
//  • click it: it hops and cycles encouraging prompts
//  • the speech bubble changes with what you are doing in the form (mode)
// ============================================================
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimation, useMotionValue, useSpring } from 'framer-motion'

export type BotMode = 'idle' | 'focus' | 'hoverSubmit' | 'sent'

const MESSAGES: Record<BotMode, string> = {
  idle: "Psst—looking for a Product & AI designer? Click 'Send Message' after filling the note →",
  focus: "I'll route this straight to Dhanashree's inbox!",
  hoverSubmit: "Hit 'Send Message'—let's make it happen!",
  sent: "Message dispatched! She'll reply soon ✨",
}

const CLICK_PROMPTS = [
  'Tell her what you are building. She loves a good brief.',
  'Roles, projects or just hello: all welcome here.',
  'Product, UI/UX or AI: pick the intent chip that fits.',
  'No pressure. A two-line note is plenty.',
]

export default function DNBot({ mode }: { mode: BotMode }) {
  const svgRef = useRef<SVGSVGElement>(null)
  const hop = useAnimation()
  const [blink, setBlink] = useState(false)
  const [promptIdx, setPromptIdx] = useState(-1)
  const timer = useRef<number>()

  // Eye tracking with springs
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const ex = useSpring(rx, { stiffness: 220, damping: 18 })
  const ey = useSpring(ry, { stiffness: 220, damping: 18 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const r = svgRef.current?.getBoundingClientRect()
      if (!r) return
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height * 0.42)
      const dist = Math.hypot(dx, dy) || 1
      const k = Math.min(1, dist / 260)
      rx.set((dx / dist) * 7 * k)
      ry.set((dy / dist) * 5 * k)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [rx, ry])

  // Natural blinking
  useEffect(() => {
    let t: number
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true)
        window.setTimeout(() => setBlink(false), 140)
        loop()
      }, 2200 + Math.random() * 3000)
    }
    loop()
    return () => window.clearTimeout(t)
  }, [])

  const onClick = () => {
    hop.start({ y: [0, -28, 0], transition: { duration: 0.55, ease: 'easeOut' } })
    setPromptIdx((i) => (i + 1) % CLICK_PROMPTS.length)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setPromptIdx(-1), 4200)
  }

  const message = promptIdx >= 0 ? CLICK_PROMPTS[promptIdx] : MESSAGES[mode]

  return (
    <div className="flex items-center gap-2 sm:gap-4">
      <motion.button type="button" onClick={onClick} animate={hop} data-cursor="HI!" aria-label="DN-Bot companion. Click for a tip." className="relative shrink-0">
        <svg ref={svgRef} viewBox="0 0 200 230" width="150" height="172" role="img" aria-hidden>
          <defs>
            <linearGradient id="botBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: 'var(--bot-body-a)' }} />
              <stop offset="1" style={{ stopColor: 'var(--bot-body-b)' }} />
            </linearGradient>
            <radialGradient id="botGlow">
              <stop offset="0" stopColor="#C89D5C" stopOpacity="0.9" />
              <stop offset="1" stopColor="#C89D5C" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* shadow */}
          <ellipse cx="100" cy="214" rx="54" ry="7" fill="rgba(0,0,0,0.22)" />

          {/* antenna with floating glow dot */}
          <line x1="100" y1="40" x2="100" y2="22" stroke="#C89D5C" strokeWidth="3" strokeLinecap="round" />
          <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
            <circle cx="100" cy="14" r="14" fill="url(#botGlow)" />
            <circle cx="100" cy="14" r="5" fill="#C89D5C" />
          </motion.g>

          {/* side nubs */}
          <circle cx="36" cy="112" r="9" fill="url(#botBody)" stroke="var(--bot-rim)" />
          <circle cx="164" cy="112" r="9" fill="url(#botBody)" stroke="var(--bot-rim)" />

          {/* capsule body */}
          <rect x="40" y="40" width="120" height="162" rx="60" fill="url(#botBody)" stroke="var(--bot-rim)" strokeWidth="1.5" />

          {/* visor */}
          <rect x="56" y="72" width="88" height="48" rx="24" fill="#0b0b0e" stroke="#C89D5C" strokeOpacity="0.7" strokeWidth="1.5" />
          <rect x="56" y="72" width="88" height="48" rx="24" fill="none" stroke="#C89D5C" strokeOpacity="0.25" strokeWidth="6" />

          {/* eyes (track the cursor, blink) */}
          <motion.g style={{ x: ex, y: ey }}>
            {[82, 118].map((cx) => (
              <motion.ellipse key={cx} cx={cx} cy={96} rx={7} ry={9} fill="#C89D5C" style={{ transformBox: 'fill-box', transformOrigin: 'center', filter: 'drop-shadow(0 0 5px #C89D5C)' }} animate={{ scaleY: blink ? 0.1 : 1 }} transition={{ duration: 0.08 }} />
            ))}
          </motion.g>

          {/* chest: DN monogram strokes */}
          <path d="M82 158v28M82 158h8a12 14 0 0 1 0 28h-8M108 186v-28l22 28v-28" fill="none" stroke="#C89D5C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
        </svg>
      </motion.button>

      {/* speech bubble */}
      <div className="relative min-h-[84px] max-w-[260px] flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="relative rounded-2xl border border-line px-4 py-3 text-[13px] leading-relaxed"
            style={{ background: 'color-mix(in srgb, var(--accent) 9%, var(--bg))' }}
            aria-live="polite"
          >
            {message}
            <span className="absolute -left-[7px] top-6 h-3 w-3 rotate-45 border-b border-l border-line" style={{ background: 'color-mix(in srgb, var(--accent) 9%, var(--bg))' }} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
