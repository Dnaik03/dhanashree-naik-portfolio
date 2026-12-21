// ============================================================
//  Skills.tsx â€” Animated "How I Work" Showcase + 6-Domain
//  Capability Deck (+ Certifications below)
// ============================================================
import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import {
  howIWorkSteps,
  skillCards,
  skillsIntro,
  type HowIWorkStep,
  type SkillCard,
} from '../data/skillsData'
import Certifications from './Certifications'
import { GitHubIcon, VercelIcon } from './Icons'

const mod = (i: number, n: number) => ((i % n) + n) % n
const wrap = (o: number, n: number) => mod(o + n / 2, n) - n / 2
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

const LazyHouse3DBuild = lazy(() => import('./skills/House3DBuild'))

function DeferredHouse3DBuild({
  stage,
  stepIndex,
}: {
  stage: 0 | 1 | 2 | 3 | 4 | 5
  stepIndex: number
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const element = containerRef.current
    if (!element || shouldLoad) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '300px 0px' }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [shouldLoad])

  const placeholder = (
    <div
      className="h-[300px] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg)]"
      aria-hidden="true"
    />
  )

  return (
    <div ref={containerRef} className="h-[300px] w-full">
      {shouldLoad ? (
        <Suspense fallback={placeholder}>
          <LazyHouse3DBuild stage={stage} stepIndex={stepIndex} />
        </Suspense>
      ) : (
        placeholder
      )}
    </div>
  )
}
function HowIWorkStage() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % howIWorkSteps.length)
    }, 1400)
    return () => window.clearInterval(id)
  }, [paused])

  const current: HowIWorkStep = howIWorkSteps[index]

  return (
    <div
      className="relative overflow-hidden rounded-[26px] border border-line p-6 md:p-10"
      style={{ background: 'color-mix(in srgb, var(--fg) 2.5%, var(--bg))' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="grid items-center gap-8 md:grid-cols-12">
        <div className="flex flex-col items-center justify-center md:col-span-5">
          <DeferredHouse3DBuild stage={current.stage} stepIndex={index} />

          {/* Clickable progress bars */}
          <div className="mt-3 flex w-full max-w-[260px] gap-1.5" role="tablist" aria-label="Build process steps">
            {howIWorkSteps.map((step, i) => (
              <button
                key={step.num}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Step ${step.num}: ${step.title}`}
                onClick={() => setIndex(i)}
                className="group flex-1 py-1.5 cursor-pointer"
              >
                <div
                  className="h-[3px] w-full overflow-hidden rounded-full"
                  style={{ background: 'color-mix(in srgb, var(--fg) 14%, transparent)' }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: 'var(--accent)' }}
                    initial={false}
                    animate={{
                      width: i <= index ? '100%' : '0%',
                      opacity: i === index ? 1 : 0.45,
                    }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.num}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3.5"
            >
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-display text-[32px] font-medium leading-none text-accent">
                  {current.num}
                </span>
                <h3 className="font-display text-[26px] font-medium leading-tight tracking-[-0.01em] md:text-[30px]">
                  {current.title}
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
                  Â· {current.buildPhase}
                </span>
              </div>

              <p className="text-[15px] leading-relaxed text-fg/90">{current.detail}</p>

              <div className="space-y-1.5 border-t border-line/80 pt-3.5 text-[13px]">
                <p className="text-muted">
                  <span className="font-medium text-fg/90">Includes: </span>
                  {current.includes}
                </p>
                <p className="text-muted">
                  <span className="uppercase tracking-[0.18em] text-accent">Focus: </span>
                  <span className="font-medium text-fg/90">{current.artifact}</span>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

function ToolChip({ name }: { name: string }) {
  const key = name.toLowerCase()
  const icon =
    key === 'github' || key === 'git & github' ? (
      <GitHubIcon width={13} height={13} />
    ) : key === 'vercel' ? (
      <VercelIcon width={12} height={12} />
    ) : null

  return (
    <li
      className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1 text-[11.5px] font-medium"
      style={{ background: 'var(--bg)' }}
    >
      {icon}
      <span>{name}</span>
    </li>
  )
}

function Card({
  card,
  index,
  count,
  pos,
  width,
  spacing,
  onExplore,
  draggedRef,
}: {
  card: SkillCard
  index: number
  count: number
  pos: MotionValue<number>
  width: number
  spacing: number
  onExplore: (card: SkillCard) => void
  draggedRef: { current: boolean }
}) {
  const offset = useTransform(pos, (p) => (count > 1 ? wrap(index - p, count) : 0))
  const x = useTransform(offset, (o) => o * spacing)
  const z = useTransform(offset, (o) => -Math.min(Math.abs(o), 2) * 90)
  const rotateY = useTransform(offset, (o) => clamp(-o * 22, -30, 30))
  const scale = useTransform(offset, (o) => 1 - Math.min(Math.abs(o), 1.5) * 0.055)
  const opacity = useTransform(offset, (o) => Math.max(0.3, 1 - Math.min(Math.abs(o), 2) * 0.3))
  const zIndex = useTransform(offset, (o) => 10 - Math.round(Math.abs(o) * 2))

  const openDetails = () => {
    if (draggedRef.current) return
    onExplore(card)
  }

  return (
    <motion.article
      onClick={openDetails}
      data-cursor="EXPLORE"
      className="!cursor-pointer flex touch-manipulation flex-col rounded-2xl border p-5 transition-colors duration-300 hover:border-accent md:p-6"
      style={{
        gridArea: '1 / 1',
        width,
        minHeight: 360,
        x,
        z,
        rotateY,
        scale,
        opacity,
        zIndex,
        borderColor: 'var(--line)',
        background: 'color-mix(in srgb, var(--fg) 3%, var(--bg))',
        boxShadow: '0 18px 45px -25px rgba(0,0,0,0.5)',
        transformStyle: 'preserve-3d',
      }}
    >
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-center gap-3">
          <span className="font-display text-3xl text-accent">{card.id}</span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted">Skill domain</span>
        </div>
        <span className="rounded-full border border-line px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted">
          {card.tier}
        </span>
      </div>

      <div className="flex-1 py-5">
        <h3 className="max-w-[400px] font-display text-[clamp(1.35rem,2vw,1.7rem)] font-medium leading-tight text-accent">
          {card.category}
        </h3>
        <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-muted">{card.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {card.capabilities.slice(0, 3).map((cap) => (
            <span key={cap} className="rounded-full border border-line px-2.5 py-1 text-[10px] text-fg/85">
              {cap}
            </span>
          ))}
          {card.capabilities.length > 3 && (
            <span className="rounded-full border border-line px-2.5 py-1 text-[10px] text-accent">
              +{card.capabilities.length - 3} more
            </span>
          )}
        </div>

        <div className="mt-4">
          <p className="mb-2 text-[9px] font-medium uppercase tracking-[0.2em] text-muted">
            Tools & platforms
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {card.tools.slice(0, 4).map((tool) => (
              <ToolChip key={tool} name={tool} />
            ))}
            {card.tools.length > 4 && (
              <li className="inline-flex items-center rounded-lg border border-line px-2.5 py-1 text-[11px] text-accent">
                +{card.tools.length - 4}
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-3">
        <span className="text-[10px] uppercase tracking-[0.18em] text-muted">
          {card.capabilities.length} capabilities
        </span>
        <button
          type="button"
          onPointerDown={(e) => {
            e.stopPropagation()
            draggedRef.current = false
          }}
          onClick={(e) => {
            e.stopPropagation()
            draggedRef.current = false
            onExplore(card)
          }}
          className="relative z-20 !cursor-pointer flex touch-manipulation items-center gap-2 py-1 text-[11px] font-semibold text-accent transition-all hover:gap-3"
        >
          Explore <span aria-hidden>â†—</span>
        </button>
      </div>
    </motion.article>
  )
}

function SkillDetails({ card, onClose }: { card: SkillCard; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex cursor-auto items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      style={{ cursor: 'auto' }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="skill-detail-title"
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        className="max-h-[85vh] w-full max-w-2xl cursor-auto overflow-y-auto overscroll-contain rounded-2xl border border-line p-6 outline-none md:p-8"
        style={{ background: 'var(--bg)', cursor: 'auto' }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Domain {card.id}
            </span>
            <h3 id="skill-detail-title" className="mt-2 font-display text-2xl leading-tight text-accent md:text-3xl">
              {card.category}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill details"
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-lg transition-colors hover:border-accent hover:text-accent"
          >
            Ã—
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-muted">{card.description}</p>

        <div className="mt-7">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">Core capabilities</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {card.capabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-2 rounded-lg border border-line p-3 text-[12px] leading-relaxed">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {cap}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 border-t border-line pt-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">Applied to</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {card.appliedTo.map((item) => (
              <span key={item} className="rounded-md border border-line px-3 py-1.5 text-xs">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-line pt-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">Tools & technology</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {card.tools.map((tool) => (
              <ToolChip key={tool} name={tool} />
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-line pt-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">Project experience</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{card.provenIn.join(' Â· ')}</p>
        </div>
      </motion.div>
    </div>,
    document.body
  )
}

function Carousel() {
  const count = skillCards.length
  const sceneRef = useRef<HTMLDivElement>(null)
  const [widthAvailable, setWidthAvailable] = useState(1000)
  const [active, setActive] = useState(0)
  const [selectedCard, setSelectedCard] = useState<SkillCard | null>(null)

  const pos = useMotionValue(0)
  const target = useRef(0)
  const anim = useRef<ReturnType<typeof animate> | undefined>(undefined)
  const pointer = useRef<{ id: number; startX: number; startPos: number; moved: boolean } | null>(null)
  const draggedRef = useRef(false)
  const wheelLocked = useRef(false)

  const tiltX = useSpring(0, { stiffness: 120, damping: 20 })
  const tiltY = useSpring(0, { stiffness: 120, damping: 20 })

  useEffect(() => {
    const el = sceneRef.current
    if (!el) return
    const observer = new ResizeObserver(() => setWidthAvailable(el.clientWidth))
    observer.observe(el)
    setWidthAvailable(el.clientWidth)
    return () => observer.disconnect()
  }, [])

  useMotionValueEvent(pos, 'change', (value) => {
    setActive(mod(Math.round(value), count))
  })

  const width = Math.min(520, widthAvailable * 0.78)
  const spacing = widthAvailable < 700 ? width * 0.94 : width * 0.76

  const snap = (value: number) => {
    target.current = value
    anim.current?.stop()
    anim.current = animate(pos, value, { type: 'spring', stiffness: 75, damping: 25, mass: 1.9 })
  }

  const step = (direction: number) => snap(Math.round(target.current) + direction)

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    anim.current?.stop()
    draggedRef.current = false
    pointer.current = { id: e.pointerId, startX: e.clientX, startPos: pos.get(), moved: false }
  }

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const current = pointer.current
      if (!current || current.id !== e.pointerId) return
      const delta = e.clientX - current.startX
      if (Math.abs(delta) > 10) {
        current.moved = true
        draggedRef.current = true
      }
      if (current.moved && count > 1) {
        pos.set(current.startPos - delta / spacing)
      }
    }

    const handleUp = (e: PointerEvent) => {
      const current = pointer.current
      if (!current || current.id !== e.pointerId) return
      if (current.moved) {
        draggedRef.current = true
        const next = Math.round(pos.get())
        target.current = next
        anim.current?.stop()
        anim.current = animate(pos, next, { type: 'spring', stiffness: 75, damping: 25, mass: 1.9 })
        window.setTimeout(() => {
          draggedRef.current = false
        }, 80)
      } else {
        draggedRef.current = false
      }
      pointer.current = null
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', handleUp)
    window.addEventListener('pointercancel', handleUp)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', handleUp)
      window.removeEventListener('pointercancel', handleUp)
    }
  }, [count, spacing, pos])

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous skill domain"
          className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-accent bg-accent text-xl font-semibold text-[var(--bg)] shadow-lg transition-all hover:scale-105 hover:brightness-110"
        >
          â†
        </button>

        <span className="min-w-[75px] text-center text-xs font-medium tracking-[0.2em] text-accent">
          {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next skill domain"
          className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-accent bg-accent text-xl font-semibold text-[var(--bg)] shadow-lg transition-all hover:scale-105 hover:brightness-110"
        >
          â†’
        </button>
      </div>

      <div
        ref={sceneRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Skill domains"
        className="relative mx-auto max-w-[900px] touch-pan-y select-none px-0 py-5 outline-none"
        style={{ perspective: 1200, cursor: 'grab' }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        onWheel={(e) => {
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 35 && !wheelLocked.current) {
            step(e.deltaX > 0 ? 1 : -1)
            wheelLocked.current = true
            window.setTimeout(() => {
              wheelLocked.current = false
            }, 650)
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerLeave={() => {
          tiltX.set(0)
          tiltY.set(0)
        }}
      >
        <motion.div
          className="grid justify-items-center"
          style={{ transformStyle: 'preserve-3d', rotateX: tiltX, rotateY: tiltY }}
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            tiltY.set(((e.clientX - rect.left) / rect.width - 0.5) * 3)
            tiltX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 2)
          }}
        >
          {skillCards.map((card, index) => (
            <Card
              key={card.id}
              card={card}
              index={index}
              count={count}
              pos={pos}
              width={width}
              spacing={spacing}
              onExplore={setSelectedCard}
              draggedRef={draggedRef}
            />
          ))}
        </motion.div>
      </div>

      <p className="text-center text-xs text-muted/80">
        Hold and drag to browse Â· Use the gold arrows Â· Select a card to explore
      </p>

      <AnimatePresence>
        {selectedCard && <SkillDetails card={selectedCard} onClose={() => setSelectedCard(null)} />}
      </AnimatePresence>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-16 px-6 py-28 md:px-16 md:py-36">
      <div className="mx-auto max-w-[1140px]">
        <p className="text-[12px] font-medium tracking-[0.28em] text-muted">{skillsIntro.eyebrow}</p>
        <h2 className="mt-5 font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.01em]">
          {skillsIntro.title} <em className="italic text-accent">{skillsIntro.titleAccent}</em>.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] text-muted">{skillsIntro.subtitle}</p>

        <div className="mt-10">
          <HowIWorkStage />
        </div>

        <div className="mt-14">
          <Carousel />
        </div>

        <Certifications />
      </div>
    </section>
  )
}
