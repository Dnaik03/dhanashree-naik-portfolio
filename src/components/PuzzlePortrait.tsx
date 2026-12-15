// ============================================================
//  PuzzlePortrait.tsx — your photo as a jigsaw puzzle.
//  Scattered pieces fly in and lock together as you scroll to the About section.
//
//  Tweak:  COLS / ROWS  = number of pieces (6 × 8 = 48)
//          scatter ranges in makePieces()
//  Photo:  content.portrait.puzzleSrc (keep it 3:4 portrait)
// ============================================================

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  motion,
  cubicBezier,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { content } from '../data/content'

const COLS = 6
const ROWS = 8

function rng(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface PieceSpec {
  x: number
  y: number
  d: string
  sx: number
  sy: number
  sr: number
  ss: number
  delay: number
}

function edge(
  P: (x: number, y: number) => string,
  sx: number,
  sy: number,
  ux: number,
  uy: number,
  nx: number,
  ny: number,
  len: number,
  sign: number,
) {
  const end = P(sx + ux * len, sy + uy * len)
  if (!sign) return `L${end}`
  const pt = (a: number, b: number) => P(sx + ux * a * len + nx * b * len * sign, sy + uy * a * len + ny * b * len * sign)
  return (
    `L${pt(0.38, 0)} C${pt(0.38, 0.08)} ${pt(0.3, 0.1)} ${pt(0.3, 0.19)} ` +
    `C${pt(0.3, 0.3)} ${pt(0.7, 0.3)} ${pt(0.7, 0.19)} ` +
    `C${pt(0.7, 0.1)} ${pt(0.62, 0.08)} ${pt(0.62, 0)} L${end}`
  )
}

function makePieces(W: number): { pieces: PieceSpec[]; pad: number; cell: number } {
  const cell = W / COLS
  const pad = Math.ceil(cell * 0.32)
  const rand = rng(7)
  const v = Array.from({ length: ROWS }, () => Array.from({ length: COLS - 1 }, () => (rand() > 0.5 ? 1 : -1)))
  const h = Array.from({ length: ROWS - 1 }, () => Array.from({ length: COLS }, () => (rand() > 0.5 ? 1 : -1)))

  const pieces: PieceSpec[] = []
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const e = {
        t: r === 0 ? 0 : -h[r - 1][c],
        r: c === COLS - 1 ? 0 : v[r][c],
        b: r === ROWS - 1 ? 0 : h[r][c],
        l: c === 0 ? 0 : -v[r][c - 1],
      }
      const P = (x: number, y: number) => `${(x + pad).toFixed(1)} ${(y + pad).toFixed(1)}`
      const d =
        `M${P(0, 0)} ` +
        edge(P, 0, 0, 1, 0, 0, -1, cell, e.t) +
        ' ' +
        edge(P, cell, 0, 0, 1, 1, 0, cell, e.r) +
        ' ' +
        edge(P, cell, cell, -1, 0, 0, 1, cell, e.b) +
        ' ' +
        edge(P, 0, cell, 0, -1, -1, 0, cell, e.l) +
        ' Z'
      pieces.push({
        x: c * cell,
        y: r * cell,
        d,
        sx: (rand() * 1.2 - 0.95) * W,
        sy: (rand() - 0.5) * W * 1.6,
        sr: (rand() - 0.5) * 120,
        ss: 0.6 + rand() * 0.6,
        // Staggered across 0 → 0.42 so pieces arrive in a graceful wave
        delay: rand() * 0.42,
      })
    }
  }
  return { pieces, pad, cell }
}

const ease = cubicBezier(0.22, 1, 0.36, 1)

function Piece({
  spec,
  progress,
  pad,
  cell,
  W,
  H,
  src,
}: {
  spec: PieceSpec
  progress: MotionValue<number>
  pad: number
  cell: number
  W: number
  H: number
  src: string
}) {
  const range: [number, number] = [spec.delay, Math.min(1, spec.delay + 0.58)]
  const x = useTransform(progress, range, [spec.sx, 0], { ease })
  const y = useTransform(progress, range, [spec.sy, 0], { ease })
  const rotate = useTransform(progress, range, [spec.sr, 0], { ease })
  const scale = useTransform(progress, range, [spec.ss, 1], { ease })
  const opacity = useTransform(progress, [spec.delay, spec.delay + 0.22], [0, 1])
  const size = cell + pad * 2

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: spec.x - pad,
        top: spec.y - pad,
        width: size,
        height: size,
        x,
        y,
        rotate,
        scale,
        opacity,
        filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.24))',
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          clipPath: `path('${spec.d}')`,
          backgroundImage: `url(${src})`,
          backgroundSize: `${W}px ${H}px`,
          backgroundPosition: `${-(spec.x - pad)}px ${-(spec.y - pad)}px`,
        }}
      />
      <svg width={size} height={size} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <path d={spec.d} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={1.2} />
      </svg>
    </motion.div>
  )
}

export default function PuzzlePortrait({ sectionRef }: { sectionRef?: React.RefObject<HTMLElement | null> }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [W, setW] = useState(440)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(Math.max(260, Math.min(520, Math.round(el.clientWidth)))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const H = Math.round((W * ROWS) / COLS)
  const { pieces, pad, cell } = useMemo(() => makePieces(W), [W])

  // Track scroll across the entire About section so assembly is unhurried and paced with reading
  const { scrollYProgress } = useScroll({
    target: sectionRef ?? wrapRef,
    offset: ['start 0.92', 'end 0.78'],
  })

  // Spring-damped progress prevents sudden snapping even during fast scrolling or anchor jumps
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    mass: 0.8,
  })
  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (value) => {
      console.log('PUZZLE SMOOTH PROGRESS:', value)
    })

    return () => unsubscribe()
  }, [smoothProgress])

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (value) => {
      console.log('PUZZLE SCROLL PROGRESS:', value)
    })

    return () => unsubscribe()
  }, [scrollYProgress])

  const still = useMotionValue(1)
  const progress = reduce ? still : smoothProgress
  useEffect(() => {
    console.log('PUZZLE REDUCED MOTION:', reduce)
  }, [reduce])
  const frameOpacity = useTransform(progress, [0.92, 1], [0, 1])

  return (
    <div ref={wrapRef} className="relative mx-auto w-full max-w-[520px]" style={{ height: H }}>
      <div className="relative" style={{ width: W, height: H }}>
        {pieces.map((spec, i) => (
          <Piece
            key={i}
            spec={spec}
            progress={progress}
            pad={pad}
            cell={cell}
            W={W}
            H={H}
            src={content.portrait.puzzleSrc}
          />
        ))}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-sm"
          style={{ opacity: frameOpacity, boxShadow: '0 0 0 1px var(--accent), 0 22px 50px rgba(0,0,0,0.22)' }}
        />
      </div>
    </div>
  )
}