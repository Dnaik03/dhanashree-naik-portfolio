import { useState, useEffect, useRef, type MouseEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import PersonalStickers from './PersonalStickers'
import { content } from '../data/content'
import type { Phase, Theme } from '../types'

interface HeroProps {
  phase: Phase
  theme: Theme
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT_EXPO },
  },
}

const DEFAULT_HERO = {
  badge: 'PRODUCT · UI/UX · AI BUILDER',
  status: 'Open to Product & UI/UX Roles',
  titlePrefix: 'Designing and shipping ',
  titleAccent: 'AI-powered',
  titleSuffix: ' digital products.',
  subtitle:
    'Based in India · Bridging product strategy, UI/UX design, and AI/ML to build working products from 0 → 1.',
  tags: [
    'Product Strategy',
    'UI/UX Design',
    'AI / ML Workflows',
    '0 → 1 Prototyping',
  ],
  scrollLabel: 'Scroll to explore',
  scrollTarget: '#about',
} as const

function smoothScrollTo(selector: string, duration = 1100, offset = 40) {
  const target = document.querySelector(selector)
  if (!target) return

  const startY = window.scrollY
  const targetY = target.getBoundingClientRect().top + startY - offset
  const distance = targetY - startY
  let startTime: number | null = null

  const step = (now: number) => {
    if (startTime === null) startTime = now
    const progress = Math.min(1, (now - startTime) / duration)
    const eased =
      progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2

    window.scrollTo(0, startY + distance * eased)
    if (progress < 1) requestAnimationFrame(step)
  }

  requestAnimationFrame(step)
}

function ScrapbookDecorations({ reducedMotion }: { reducedMotion: boolean | null }) {
  return (
    <>
      <motion.div
        className="pointer-events-none absolute inset-0 z-[2]"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        aria-hidden="true"
      >
        <div className="absolute left-[16%] top-[16%] h-[76px] w-[76px] rotate-[-42deg] bg-[#C94C5C] shadow-sm" />
        <div className="absolute left-[14%] top-[25%] h-[68px] w-[68px] rotate-[-12deg] bg-[#B9A1C8] shadow-sm" />
        <div className="absolute right-[11%] top-[23%] h-[88px] w-[88px] rounded-full bg-[#C98BAF]" />
        <div className="absolute bottom-[19%] left-[2%] h-[100px] w-[100px] rounded-full bg-[#50364F]" />
        <div className="absolute bottom-[9%] left-[13%] h-[65px] w-[65px] rounded-full bg-[#244CEB]" />

        {/* Yellow paper with ribbon and bow */}
        <div className="absolute bottom-[9%] right-[7%] h-[78px] w-[78px] rotate-[-10deg] bg-[#F1D36C] shadow-sm">
          <div className="absolute left-[37%] top-0 h-full w-[19px] bg-[#C94C5C]/90" />
          <div className="absolute left-0 top-[37%] h-[18px] w-full bg-[#C94C5C]/90" />
          <div className="absolute left-[22%] top-[25%] h-[18px] w-[20px] rotate-[35deg] rounded-full border-[3px] border-[#8F3545] bg-[#D96B76]" />
          <div className="absolute left-[48%] top-[25%] h-[18px] w-[20px] rotate-[-35deg] rounded-full border-[3px] border-[#8F3545] bg-[#D96B76]" />
          <div className="absolute left-[39%] top-[34%] h-[12px] w-[12px] rounded-full bg-[#8F3545]" />
        </div>

        <div className="absolute right-[-1%] top-[31%] rotate-[12deg] text-[48px] drop-shadow-sm">
          📸
        </div>
        <span className="absolute left-[7%] top-[11%] text-6xl text-[#D6AE45]">✦</span>
        <span className="absolute left-[18%] top-[21%] text-4xl text-[#D6AE45]">✧</span>
        <span className="absolute right-[12%] top-[29%] text-2xl text-[#D6AE45]">✧</span>

        <svg className="absolute left-[23%] top-[2%] h-16 w-[55%]" viewBox="0 0 220 65" fill="none">
          <path d="M5 48 Q65 2 112 35 T215 12" stroke="#9C8050" strokeWidth="1.5" />
          <path d="M15 53 L25 45 L35 53" stroke="#C6A15B" strokeWidth="1" />
        </svg>

        <svg className="absolute right-[21%] top-[9%] h-12 w-[90px] rotate-[8deg]" viewBox="0 0 90 48" fill="none">
          <path d="M3 5 Q45 35 87 4" stroke="#9C8050" strokeWidth="1.2" />
          <path d="M15 12 L25 16 L21 27 Z" fill="#C94C5C" />
          <path d="M37 20 L47 22 L43 34 Z" fill="#B9A1C8" />
          <path d="M59 18 L69 14 L69 27 Z" fill="#F1D36C" />
        </svg>

        <div className="absolute bottom-[27%] right-[2%] rotate-[-12deg] text-[30px] text-[#D6AE45]">
          ✿
        </div>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute inset-0 z-[2]"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: reducedMotion ? 0 : 0.15 }}
        aria-hidden="true"
      >
        <div
          className="absolute left-[17%] top-[2%] z-0 h-[85px] w-[54px] rotate-[-18deg] bg-[#E9A98F] shadow-sm"
          style={{
            clipPath:
              'polygon(0 0, 100% 5%, 92% 18%, 100% 30%, 91% 45%, 100% 60%, 90% 75%, 100% 100%, 0 95%)',
          }}
        />
        <div
          className="absolute right-[12%] top-[39%] h-[88px] w-[38px] rotate-[16deg] bg-[#7FA99B] shadow-sm"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)',
          }}
        />
        <div className="absolute bottom-[30%] left-[9%] grid h-[58px] w-[58px] rotate-[-14deg] grid-cols-3 overflow-hidden shadow-sm">
          {Array.from({ length: 9 }, (_, i) => (
            <span
              key={i}
              className={i % 2 === 0 ? 'bg-[#F0C8A8]' : 'bg-[#8C6C7B]'}
            />
          ))}
        </div>
        <div className="absolute bottom-[22%] right-[10%] h-[70px] w-[42px] rotate-[13deg] overflow-hidden bg-[#E9C7A9] shadow-sm">
          <div
            className="absolute inset-0 rotate-[-25deg] scale-150"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent 0 8px, #C87970 8px 12px)',
            }}
          />
        </div>
        <div className="absolute right-[5%] top-[11%] flex h-[48px] w-[42px] rotate-[12deg] items-center justify-center border-[4px] border-dashed border-[#F5E6D0] bg-[#8C9DB5] text-xl shadow-sm">
          ✉
        </div>
        <svg className="absolute left-[8%] top-[39%] h-[42px] w-[28px] rotate-[-15deg]" viewBox="0 0 28 42" fill="none">
          <path
            d="M18 7V29C18 38 5 38 5 29V10C5 2 24 2 24 10V29"
            stroke="#B78B52"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute bottom-[12%] left-[5%] rotate-[12deg] text-[35px] text-[#E8A2A8]">
          ✿
        </div>
        <div className="absolute right-[4%] bottom-[40%] rotate-[12deg] text-[25px] text-[#D6AE45]">
          ✧
        </div>
        <div className="absolute left-[25%] bottom-[5%] rotate-[-15deg] text-[24px] text-[#C94C5C]">
          ♥
        </div>
        <div
          className="absolute left-[39%] top-[3%] h-[17px] w-[58px] rotate-[-8deg] bg-[#E7C5A0]/90 shadow-sm"
          style={{
            backgroundImage:
              'repeating-linear-gradient(135deg, transparent 0 5px, rgba(255,255,255,0.35) 5px 8px)',
          }}
        />
      </motion.div>

      {/* Golden doorway */}
      <motion.div
        className="pointer-events-none absolute left-[20%] top-[5%] z-[5] h-[85%] w-[60%] rounded-t-[50%] rounded-b-none border-[1.5px] border-[#C6A15B] bg-[#D6B46F] shadow-[0_16px_40px_rgba(111,82,39,0.12)]"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        aria-hidden="true"
      />
    </>
  )
}

export default function Hero({ phase: _phase, theme: _theme }: HeroProps) {
  const [stickersOpen, setStickersOpen] = useState(false)
  const reducedMotion = useReducedMotion()

  const hero = content.hero
  const badge = hero.badge || DEFAULT_HERO.badge
  const status = hero.status || DEFAULT_HERO.status
  const subtitle = hero.subtitle || DEFAULT_HERO.subtitle
  const tags = hero.tags?.length ? hero.tags : DEFAULT_HERO.tags
  const scrollTarget = hero.scrollTarget || DEFAULT_HERO.scrollTarget
  const scrollLabel = hero.scrollLabel || DEFAULT_HERO.scrollLabel

  const handleScrollToSection = (e: MouseEvent<HTMLAnchorElement>) => {
    const target = document.querySelector(scrollTarget)
    if (!target) return
    e.preventDefault()
    smoothScrollTo(scrollTarget, 1200, 40)
  }

  const portraitRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    portraitRef.current?.setAttribute('fetchpriority', 'high')
  }, [])

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] w-full max-w-full overflow-x-clip"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Portrait Studio */}
      <div
        className="
          relative z-20 mx-auto flex w-full max-w-[540px]
          flex-col items-center px-5 pb-8 pt-[65px]
          md:absolute md:inset-y-[92px] md:right-5
          md:h-auto md:w-[47%] md:max-w-[700px]
          md:px-2 md:pb-0 md:pt-0
          lg:right-12
        "
      >
        <div
          className="
            relative mt-5 flex
            h-[min(350px,44svh)] w-[78%] max-w-[340px]
            shrink-0 items-center justify-center
            md:mt-12 md:h-[min(570px,72svh)] md:w-[82%] md:max-w-[440px]
          "
          onMouseEnter={() => setStickersOpen(true)}
          onMouseLeave={() => setStickersOpen(false)}
        >
          <ScrapbookDecorations reducedMotion={reducedMotion} />

          <motion.button
            type="button"
            onClick={() => setStickersOpen((prev) => !prev)}
            onFocus={() => setStickersOpen(true)}
            onBlur={() => setStickersOpen(false)}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            aria-label="Toggle personal photo cards for Dhanashree Naik"
            aria-expanded={stickersOpen}
            className="
              absolute inset-0 z-10 overflow-visible border-0 bg-transparent
              focus-visible:outline focus-visible:outline-2
              focus-visible:outline-offset-4 focus-visible:outline-accent
            "
          >
            <img
              ref={portraitRef}
              src="/images/hero/portrait-cutout.png"
              alt="Dhanashree Naik — Product Builder, UI/UX Designer, and AI Developer"
              decoding="async"
              className="
                absolute bottom-[57px] left-1/2
                h-[85%] w-auto max-w-[88%]
                -translate-x-1/2 object-contain object-bottom
              "
              draggable={false}
            />
          </motion.button>

          <div className="pointer-events-none absolute inset-[-10%] z-20 scale-[0.85] transform-gpu">
            <PersonalStickers open={stickersOpen} />
          </div>
        </div>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: reducedMotion ? 0 : 0.2 }}
          className="relative z-40 -mt-8 font-display text-[20px] italic tracking-wide text-accent"
        >
          Hover or tap to say hi ↓
        </motion.p>
      </div>

      {/* Introduction */}
      <motion.div
        className="
          relative z-10 mx-auto flex w-full min-w-0
          max-w-[1600px] items-start px-5 pb-24 pt-2
          md:min-h-[100svh] md:items-center
          md:px-16 md:pb-28 md:pt-24
          lg:px-24
        "
        initial={reducedMotion ? false : 'hidden'}
        animate="show"
        variants={{
          show: {
            transition: {
              staggerChildren: reducedMotion ? 0 : 0.07,
              delayChildren: reducedMotion ? 0 : 0.02,
            },
          },
        }}
      >
        <div className="w-full min-w-0 max-w-[560px]">
          <motion.p
            variants={itemVariants}
            className="text-[10px] font-medium tracking-[0.16em] text-muted md:text-xs md:tracking-[0.22em]"
          >
            {badge}
          </motion.p>

          <motion.div variants={itemVariants} className="mt-3">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-accent/40 bg-accent/12 px-3.5 py-1.5 text-[10px] font-medium tracking-wide text-fg backdrop-blur-md md:text-[11px]">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-accent" />
              </span>
              {status}
            </span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            variants={itemVariants}
            className="
              mt-5 w-full break-words font-display
              text-[clamp(2rem,8vw,2.8rem)] font-medium
              leading-[1.08] tracking-[-0.01em]
              md:text-[clamp(2.1rem,3.5vw,3.6rem)]
            "
          >
            {hero.title?.length ? (
              hero.title.map((part, i) =>
                'em' in part && part.em ? (
                  <em key={i} className="italic text-accent">
                    {part.text}
                  </em>
                ) : (
                  <span key={i}>{part.text}</span>
                ),
              )
            ) : (
              <>
                {DEFAULT_HERO.titlePrefix}
                <em className="italic text-accent">{DEFAULT_HERO.titleAccent}</em>
                {DEFAULT_HERO.titleSuffix}
              </>
            )}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 max-w-[520px] text-[13px] leading-relaxed text-muted md:mt-6 md:text-[15px]"
          >
            {subtitle}
          </motion.p>

          <motion.ul
            variants={itemVariants}
            aria-label="Core capabilities"
            className="mt-5 flex max-w-full flex-wrap gap-2 md:mt-8 md:gap-2.5"
          >
            {tags.map((tag) => (
              <li
                key={tag}
                className="max-w-full rounded-full border border-line px-3 py-1.5 text-[10px] leading-tight tracking-wide backdrop-blur-sm md:px-4 md:py-2 md:text-xs"
              >
                {tag}
              </li>
            ))}
          </motion.ul>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href={scrollTarget}
        onClick={handleScrollToSection}
        data-cursor="EXPLORE"
        aria-label={`${scrollLabel} — jump to About section`}
        className="
          absolute bottom-5 left-5 z-20
          flex items-center gap-2.5
          text-[10px] tracking-[0.18em] text-muted
          md:bottom-8 md:left-16 md:text-xs
          lg:left-24
        "
      >
        {scrollLabel}

        <motion.svg
          width="14"
          height="18"
          viewBox="0 0 14 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={
            reducedMotion
              ? undefined
              : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <path d="M7 1v15M1.5 10.5L7 16l5.5-5.5" />
        </motion.svg>
      </motion.a>
    </section>
  )
}