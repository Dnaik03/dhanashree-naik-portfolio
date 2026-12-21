
import { motion } from 'framer-motion'
import DNLogo from './DNLogo'
import { getWordmarkSize } from '../utils/wordmark'
import { content } from '../data/content'
import type { Phase } from '../types'

// ------------------------------------------------------------
// Animation settings
// ------------------------------------------------------------

const EASE = [0.76, 0, 0.24, 1] as const
const FADE_EASE = [0.22, 1, 0.36, 1] as const

const LOGO_TRANSITION = {
  duration: 0.4,
  ease: FADE_EASE,
}

const WORDMARK_TRANSITION = {
  duration: 0.4,
  ease: FADE_EASE,
}

// ------------------------------------------------------------
// Preloader
// ------------------------------------------------------------

export default function Preloader({ phase }: { phase: Phase }) {
  if (phase === 'done') return null

  const expanded = phase === 'expand' || phase === 'burst'
  const bursting = phase === 'burst'

  const [firstName = '', lastName = ''] = content.name.trim().split(/\s+/)
  const wordmarkSize = getWordmarkSize()

  // Use the visual viewport to keep the intro centred on mobile.
  const viewport = window.visualViewport

  const viewportStyle = {
    position: 'fixed' as const,
    left: viewport?.offsetLeft ?? 0,
    top: viewport?.offsetTop ?? 0,
    width: viewport?.width ?? document.documentElement.clientWidth,
    height: viewport?.height ?? document.documentElement.clientHeight,
  }

  return (
    <div
      className="pointer-events-none z-40 grid place-items-center"
      style={viewportStyle}
      aria-hidden="true"
    >
      {/* DN logo */}
      <motion.div
        className="absolute"
        animate={{
          opacity: phase === 'logo' ? 1 : 0,
          scale: phase === 'logo' ? 1 : 0.9,
        }}
        transition={LOGO_TRANSITION}
      >
        <DNLogo size={96} draw />
      </motion.div>

      {/* Expanding name */}
      <motion.div
        className="flex items-baseline whitespace-nowrap font-display font-medium uppercase"
        style={{
          fontSize: wordmarkSize,
          letterSpacing: '0.18em',
        }}
        initial={{ opacity: 0 }}
        animate={{
          opacity: bursting ? 0 : expanded ? 1 : 0,
        }}
        transition={{
          ...WORDMARK_TRANSITION,
          duration: bursting ? 0.3 : 0.4,
        }}
      >
        <span>{firstName[0]}</span>

        <motion.span
          className="inline-block overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: expanded ? 'auto' : 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {firstName.slice(1)}
        </motion.span>

        <motion.span
          className="inline-block"
          initial={{ width: 0 }}
          animate={{ width: expanded ? '0.5em' : 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        />

        <span>{lastName[0]}</span>

        <motion.span
          className="inline-block overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: expanded ? 'auto' : 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {lastName.slice(1)}
        </motion.span>
      </motion.div>
    </div>
  )
}
