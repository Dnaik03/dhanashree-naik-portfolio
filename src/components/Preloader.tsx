// ============================================================
//  Preloader.tsx — DN logo → "DHANASHREE NAIK" wordmark
//  0.0–0.7s  logo draws in
//  0.7–1.3s  logo fades, D and N expand horizontally into the full name
//  1.3s      the name vanishes; ParticleCanvas replaces it with particles
//            at the exact same positions (so it looks like it shatters)
// ============================================================
import { motion } from 'framer-motion'
import DNLogo from './DNLogo'
import { getWordmarkSize } from './ParticleCanvas'
import { content } from '../data/content'
import type { Phase } from '../types'

const EASE = [0.76, 0, 0.24, 1] as const

export default function Preloader({ phase }: { phase: Phase }) {
  if (phase === 'done') return null

  const expanded = phase === 'expand' || phase === 'burst'
  const showWordmark = phase !== 'logo'
  const bursting = phase === 'burst'

  const [first, last] = content.name.split(' ') // "DHANASHREE", "NAIK"
  const size = getWordmarkSize()

  return (
    <div className="pointer-events-none fixed inset-0 z-40 grid place-items-center" aria-hidden>
      {/* Stage 1: the monogram */}
      <motion.div
        className="absolute"
        animate={{ opacity: phase === 'logo' ? 1 : 0, scale: phase === 'logo' ? 1 : 0.9 }}
        transition={{ duration: 0.25 }}
      >
        <DNLogo size={96} draw />
      </motion.div>

      {/* Stage 2: D + N expand outward into the full name */}
      <motion.div
        className="flex items-baseline whitespace-nowrap font-display font-medium uppercase"
        style={{ fontSize: size, letterSpacing: '0.18em' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: bursting ? 0 : showWordmark ? 1 : 0 }}
        transition={{ duration: bursting ? 0.12 : 0.25 }}
      >
        <span>{first[0]}</span>
        <motion.span
          className="inline-block overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: expanded ? 'auto' : 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {first.slice(1)}
        </motion.span>
        {/* the gap between first and last name */}
        <motion.span
          className="inline-block"
          initial={{ width: 0 }}
          animate={{ width: expanded ? '0.5em' : 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        />
        <span>{last[0]}</span>
        <motion.span
          className="inline-block overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: expanded ? 'auto' : 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {last.slice(1)}
        </motion.span>
      </motion.div>
    </div>
  )
}
