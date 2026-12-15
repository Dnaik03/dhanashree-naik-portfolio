// ============================================================
//  Cursor.tsx — custom magnetic cursor
//  Add  data-cursor="TEXT"  to any element to make the cursor
//  grow into a bubble showing TEXT and drift slightly toward it.
//  Examples used: "PULL" (lamp cord), "EXPLORE" (links).
//  Hidden automatically on touch devices.
// ============================================================
import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const MAGNET_STRENGTH = 0.3 // 0 = no pull toward the element, 1 = snaps to its centre

export default function Cursor() {
  const [enabled] = useState(() => window.matchMedia('(pointer: fine)').matches)
  const [label, setLabel] = useState<string | null>(null)

  // Raw target position, then a spring so it trails smoothly
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 520, damping: 38, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 520, damping: 38, mass: 0.35 })

  useEffect(() => {
    if (!enabled) return

    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      if (el) {
        // Magnetic: nudge the cursor toward the centre of the hovered element
        const r = el.getBoundingClientRect()
        x.set(e.clientX + (r.left + r.width / 2 - e.clientX) * MAGNET_STRENGTH)
        y.set(e.clientY + (r.top + r.height / 2 - e.clientY) * MAGNET_STRENGTH)
        setLabel(el.dataset.cursor ?? null)
      } else {
        x.set(e.clientX)
        y.set(e.clientY)
        setLabel(null)
      }
    }

    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[100]"
      style={{ x: sx, y: sy }}
      aria-hidden
    >
      <motion.div
        className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[10px] font-medium tracking-[0.2em] transition-colors duration-200 ${
          label ? 'bg-accent text-[#0E0E11]' : 'bg-fg/80 backdrop-blur-[2px]'
        }`}
        animate={{ width: label ? 84 : 14, height: label ? 84 : 14 }}
        transition={{ type: 'spring', stiffness: 350, damping: 26 }}
        style={{ filter: label ? 'none' : 'blur(0.6px)' }}
      >
        {label}
      </motion.div>
    </motion.div>
  )
}
