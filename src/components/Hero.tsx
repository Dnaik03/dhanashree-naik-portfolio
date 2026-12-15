// ============================================================
//  Hero.tsx — left: text content + golden status pill, right: particle portrait
// ============================================================
import { motion } from 'framer-motion'
import ParticleCanvas from './ParticleCanvas'
import { content } from '../data/content'
import type { Phase, Theme } from '../types'

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
}

export default function Hero({ phase, theme }: { phase: Phase; theme: Theme }) {
  const revealed = phase === 'burst' || phase === 'done'
  const { hero } = content

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />

      <ParticleCanvas phase={phase} theme={theme} />

      <motion.div
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] items-start px-6 pb-28 pt-[56svh] md:px-16 lg:items-center lg:px-24 lg:pt-28"
        initial="hidden"
        animate={revealed ? 'show' : 'hidden'}
        variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.02 } } }}
      >
        <div className="max-w-[560px]">
          <motion.span
            variants={item}
            className="block text-[12px] font-medium tracking-[0.22em] text-muted"
          >
            {hero.badge}
          </motion.span>

          {/* Luxury frosted-champagne status pill */}
          <motion.div variants={item} className="mt-3.5">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-accent/12 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.06em] text-fg backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {hero.status}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-5 font-display text-[clamp(2.1rem,3.5vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.01em]"
          >
            {hero.title.map((part, i) =>
              'em' in part && part.em ? (
                <em key={i} className="italic text-accent">
                  {part.text}
                </em>
              ) : (
                <span key={i}>{part.text}</span>
              ),
            )}
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-[520px] text-[15px] leading-relaxed text-muted">
            {hero.subtitle}
          </motion.p>

          <motion.ul variants={item} className="mt-8 flex flex-wrap gap-2.5">
            {hero.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line px-4 py-2 text-xs tracking-wide backdrop-blur-sm"
              >
                {tag}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.a
          variants={item}
          href={hero.scrollTarget}
          onClick={(e) => {
            const target = document.querySelector(hero.scrollTarget)
            if (!target) return
            e.preventDefault()
            const startY = window.scrollY
            const targetY = target.getBoundingClientRect().top + startY - 40
            const distance = targetY - startY
            const duration = 1400
            let startTime: number | null = null

            const step = (now: number) => {
              if (!startTime) startTime = now
              const elapsed = Math.min(1, (now - startTime) / duration)
              // Cubic ease-in-out
              const ease = elapsed < 0.5 ? 4 * elapsed * elapsed * elapsed : 1 - Math.pow(-2 * elapsed + 2, 3) / 2
              window.scrollTo(0, startY + distance * ease)
              if (elapsed < 1) requestAnimationFrame(step)
            }
            requestAnimationFrame(step)
          }}
          data-cursor="EXPLORE"
          className="absolute bottom-8 left-6 flex items-center gap-3 text-xs tracking-[0.2em] text-muted md:left-16 lg:left-24"
        >
          {hero.scrollLabel}
          <motion.svg
            width="14"
            height="18"
            viewBox="0 0 14 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M7 1v15M1.5 10.5L7 16l5.5-5.5" />
          </motion.svg>
        </motion.a>
      </motion.div>
    </section>
  )
}