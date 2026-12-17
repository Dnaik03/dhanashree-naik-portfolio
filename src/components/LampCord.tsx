// ============================================================
//  LampCord.tsx — pull-string lamp (top-right) = theme switch
//  - Drag the brass toggle down: past PULL_TRIGGER it clicks and
//    the theme flips. Let go and the cord springs back.
//  - A simple tap/click or Enter/Space also pulls it.
//  - Bulb glows in light mode, goes dim in dark mode.
// ============================================================
import { useRef, useState } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import type { Theme } from '../types'

const CORD_BASE = 130 // resting cord length (px)
const PULL_MAX = 80 // how far it can be dragged (px)
const PULL_TRIGGER = 34 // how far you must pull for the "click"

// ---- Tiny mechanical click sound, generated in code (no audio file needed) ----
let audioCtx: AudioContext | null = null
function playClick() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    audioCtx = audioCtx ?? new Ctx()
    const t = audioCtx.currentTime
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = 'square'
    osc.frequency.setValueAtTime(1900, t)
    osc.frequency.exponentialRampToValueAtTime(260, t + 0.04)
    gain.gain.setValueAtTime(0.05, t)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06)
    osc.connect(gain).connect(audioCtx.destination)
    osc.start(t)
    osc.stop(t + 0.07)
  } catch {
    /* audio blocked – theme still switches */
  }
}

interface Props {
  theme: Theme
  onToggle: () => void
  visible: boolean
}

export default function LampCord({ theme, onToggle, visible }: Props) {
  const isLight = theme === 'light'

  const y = useMotionValue(0) // how far the toggle is pulled down
  const sway = useMotionValue(0) // rotation of the whole cord (little wobble after a click)
  const cordHeight = useTransform(y, (v) => CORD_BASE + v)
  const fired = useRef(false) // makes sure one pull = one click
  const [flash, setFlash] = useState(0) // changes on every toggle → replays the glow burst

  // The "click": sound + theme change + glow burst + wobble
  const fire = () => {
    playClick()
    onToggle()
    setFlash((n) => n + 1)
    animate(sway, [0, 6, -4, 2.5, -1, 0], { duration: 1.2, ease: 'easeOut' })
  }

  const springBack = () => animate(y, 0, { type: 'spring', stiffness: 420, damping: 7 })

  // Quick tap (or keyboard): pull down automatically, click, release
  const tapPull = () => {
    animate(y, 46, { duration: 0.12, ease: 'easeOut' }).then(() => {
      fire()
      springBack()
    })
  }

  return (
    <>
      {/* Expanding glow/shade burst from the lamp on every toggle */}
      {flash > 0 && (
        <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
          <motion.div
            key={flash}
            className="absolute right-6 top-6 h-[70vmax] w-[70vmax] translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: isLight
                ? 'radial-gradient(circle, rgba(255,226,170,0.85) 0%, rgba(255,226,170,0) 62%)'
                : 'radial-gradient(circle, rgba(8,8,12,0.8) 0%, rgba(8,8,12,0) 62%)',
            }}
            initial={{ opacity: 0.9, scale: 0.15 }}
            animate={{ opacity: 0, scale: 1 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          />
        </div>
      )}

      <motion.div
        className="fixed right-5 top-0 z-50 md:right-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -30 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ pointerEvents: visible ? 'auto' : 'none' }}
      >
        {/* Fixture: ceiling mount, cable, socket and bulb. The cord hangs from the ring on the mount. */}
        <div className="pointer-events-none relative hidden h-[84px] w-14 md:pointer-events-auto md:block">
          <div className="absolute left-[6px] top-0 h-2.5 w-11 rounded-b-md bg-gradient-to-b from-[#d9b87c] to-[#8f6a2f]" />
          <div className="absolute left-[28px] top-2.5 h-7 w-px bg-fg/40" />
          <div className="absolute left-[22px] top-[38px] h-3.5 w-3 rounded-sm bg-gradient-to-r from-[#8f6a2f] via-[#e2c58f] to-[#8f6a2f]" />
          <motion.div
            className="absolute left-[14px] top-[51px] h-7 w-7 rounded-full"
            initial={false}
            animate={
              isLight
                ? {
                  backgroundColor: '#FFE9B8',
                  boxShadow: '0 0 24px 8px rgba(200,157,92,0.55), 0 0 80px 30px rgba(200,157,92,0.25)',
                }
                : {
                  backgroundColor: '#3A3A40',
                  boxShadow: '0 0 0px 0px rgba(200,157,92,0), 0 0 0px 0px rgba(200,157,92,0)',
                }
            }
            transition={{ duration: 0.6 }}
          />
          {/* Small brass ring the cord is tied to */}
          <div className="absolute left-[43px] top-[7px] h-2.5 w-2.5 rounded-full border-2 border-[#8f6a2f] bg-[#e2c58f]" />
        </div>

        {/* The cord (a brass bead chain) hanging from the ring on the mount */}
        <motion.div
          className="absolute left-[47px] top-[15px]"
          style={{ rotate: sway, transformOrigin: 'top center' }}
        >
          <motion.div
            className="w-[2px] rounded-full"
            style={{
              height: cordHeight,
              backgroundImage: 'repeating-linear-gradient(180deg,#C89D5C 0 3px,#8f6a2f 3px 5px)',
            }}
          />

          {/* The brass pull toggle */}
          <motion.button
            type="button"
            data-cursor="PULL"
            aria-label={isLight ? 'Pull for dark mode' : 'Pull for light mode'}
            className="absolute left-1/2 h-8 w-4 -translate-x-1/2 rounded-b-full rounded-t-md bg-gradient-to-r from-[#8f6a2f] via-[#f0d9a8] to-[#8f6a2f] shadow-md before:absolute before:-inset-3 before:content-['']"
            style={{ top: CORD_BASE, y }}
            drag="y"
            dragConstraints={{ top: 0, bottom: PULL_MAX }}
            dragElastic={0.12}
            dragMomentum={false}
            onDrag={() => {
              if (!fired.current && y.get() > PULL_TRIGGER) {
                fired.current = true
                fire()
              }
            }}
            onDragEnd={() => {
              fired.current = false
              springBack()
            }}
            onTap={() => {
              if (y.get() < 4) tapPull()
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                tapPull()
              }
            }}
          >
            {/* Label travels with the toggle */}
            <span className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap text-[9px] font-medium tracking-[0.25em] text-muted sm:block">
              {isLight ? 'PULL FOR DARK MODE' : 'PULL FOR LIGHT MODE'}
            </span>
          </motion.button>
        </motion.div>
      </motion.div>
    </>
  )
}