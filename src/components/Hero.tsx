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
    <section id="home" className="relative min-h-[100svh] w-full max-w-full overflow-x-clip">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />

      <ParticleCanvas phase={phase} theme={theme} />

      <motion.div
        className="relative z-10 mx-auto flex min-h-[100svh] w-full min-w-0 max-w-[1600px] items-start px-4 pb-24 pt-[calc(48px+min(48svh,375px)+12px)] md:px-16 md:pb-28 md:pt-[56svh] lg:items-center lg:px-24 lg:pt-28"
        initial="hidden"
        animate={revealed ? 'show' : 'hidden'}
        variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.02 } } }}
      >
        <div className="w-full min-w-0 max-w-[560px]">
          <motion.span
            variants={item}
            className="block max-w-full break-words text-[10px] font-medium tracking-[0.16em] text-muted md:text-[12px] md:tracking-[0.22em]"
          >
            {hero.badge}
          </motion.span>

          {/* Luxury frosted-champagne status pill */}
          <motion.div variants={item} className="mt-3 max-w-full md:mt-3.5">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-accent/40 bg-accent/12 px-3 py-1.5 text-[10px] font-medium tracking-[0.06em] text-fg backdrop-blur-md md:gap-2.5 md:px-3.5 md:text-[11px]">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="min-w-0 break-words">{hero.status}</span>
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-4 w-full max-w-full break-words font-display text-[clamp(1.65rem,6.5vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.01em] md:mt-5 md:text-[clamp(2.1rem,3.5vw,3.6rem)] md:leading-[1.08]"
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

          <motion.p
            variants={item}
            className="mt-4 max-w-[520px] break-words text-[13px] leading-relaxed text-muted md:mt-6 md:text-[15px]"
          >
            {hero.subtitle}
          </motion.p>

          <motion.ul variants={item} className="mt-5 flex max-w-full flex-wrap gap-2 md:mt-8 md:gap-2.5">
            {hero.tags.map((tag) => (
              <li
                key={tag}
                className="max-w-full break-words rounded-full border border-line px-3 py-1.5 text-[10px] leading-tight tracking-wide backdrop-blur-sm md:px-4 md:py-2 md:text-xs"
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
          className="absolute bottom-6 left-4 flex items-center gap-2.5 text-[10px] tracking-[0.18em] text-muted md:bottom-8 md:left-16 md:gap-3 md:text-xs md:tracking-[0.2em] lg:left-24"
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