// =============================================================================
//  ArchiveCrate.tsx
//  Reusable 3D archival crate with hover/focus lid physics and fanned cards.
// =============================================================================
import { memo, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// Box dimensions in px (width, height, depth)
const BW = 196
const BH = 84
const BD = 92
const METAL_BORDER = '1px solid rgba(255,255,255,0.16)'
const SIDE_ANGLES = [-90, 90] as const

export interface ArchiveCrateProps {
  number: string
  title: string
  subtitle: string
  count: number
  glow: string
  cardColors: string[]
  active: boolean
  onSelect: () => void
  /** Unique layoutId so each section's ACTIVE pill animates independently */
  pillId: string
}

function ArchiveCrateComponent({
  number,
  title,
  subtitle,
  count,
  glow,
  cardColors,
  active,
  onSelect,
  pillId,
}: ArchiveCrateProps) {
  const [hover, setHover] = useState(false)
  const open = active || hover
  const safeCount = Math.max(1, count)

  // Precompute divider card geometry once per count change
  const cards = useMemo(() => {
    const step = safeCount > 1 ? (BD - 40) / (safeCount - 1) : 0
    const z0 = safeCount > 1 ? -BD / 2 + 16 : -4
    const lead = Math.floor(safeCount / 2)
    const width = BW - 24

    return Array.from({ length: safeCount }, (_, i) => ({
      index: i,
      label: String(i + 1).padStart(2, '0'),
      height: BH - 12 + (i % 2) * 5,
      isLead: i === lead,
      color: cardColors[i % cardColors.length] ?? '#e2c58f',
      z: z0 + i * step,
      width,
    }))
  }, [safeCount, cardColors])

  return (
    <article className="flex min-w-0 flex-col items-center">
      {/* Compact height on mobile; full 240px on sm+ */}
      <button
        type="button"
        onClick={onSelect}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        data-cursor="OPEN"
        aria-pressed={active}
        aria-label={`${title}. ${subtitle}`}
        className="relative flex h-[138px] w-full items-center justify-center sm:block sm:h-[240px] sm:max-w-[290px]"
        style={{ perspective: 1000, perspectiveOrigin: '50% 25%' }}
      >
        {/* Purely decorative 3D crate geometry hidden from screen readers */}
        <div
          aria-hidden="true"
          className="relative h-[240px] w-[240px] shrink-0 origin-center scale-[0.58] sm:h-full sm:w-full sm:scale-100"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Ambient glow on the table */}
          <motion.div
            className="pointer-events-none absolute inset-x-8 bottom-4 h-20 rounded-full blur-2xl"
            style={{ background: glow }}
            animate={{ opacity: open ? 0.5 : 0.1 }}
            transition={{ duration: 0.5 }}
          />

          {/* 3D Camera */}
          <motion.div
            className="absolute inset-0"
            style={{ transformStyle: 'preserve-3d' }}
            animate={{ rotateX: -30, rotateY: open ? -10 : -20 }}
            transition={{ type: 'spring', stiffness: 90, damping: 16 }}
          >
            <div className="absolute left-1/2 top-[60%]" style={{ transformStyle: 'preserve-3d' }}>
              {/* Floor + inner glow */}
              <div
                style={{
                  position: 'absolute',
                  left: -BW / 2,
                  top: -BD / 2,
                  width: BW,
                  height: BD,
                  transform: `rotateX(90deg) translateZ(${-BH / 2}px)`,
                  background: '#141317',
                }}
              />
              <motion.div
                style={{
                  position: 'absolute',
                  left: -BW / 2,
                  top: -BD / 2,
                  width: BW,
                  height: BD,
                  transform: `rotateX(90deg) translateZ(${-BH / 2 + 0.5}px)`,
                  background: `radial-gradient(ellipse at center, ${glow}, transparent 70%)`,
                }}
                animate={{ opacity: open ? 0.9 : 0 }}
                transition={{ duration: 0.5 }}
              />

              {/* Back wall + inner reflection */}
              <div
                style={{
                  position: 'absolute',
                  left: -BW / 2,
                  top: -BH / 2,
                  width: BW,
                  height: BH,
                  transform: `translateZ(${-BD / 2}px)`,
                  background: 'linear-gradient(180deg,#2a282d,#19181c)',
                  border: METAL_BORDER,
                }}
              />
              <motion.div
                style={{
                  position: 'absolute',
                  left: -BW / 2,
                  top: -BH / 2,
                  width: BW,
                  height: BH,
                  transform: `translateZ(${-BD / 2 + 0.5}px)`,
                  background: `linear-gradient(0deg, ${glow}, transparent 75%)`,
                }}
                animate={{ opacity: open ? 0.55 : 0 }}
                transition={{ duration: 0.5 }}
              />

              {/* Side walls */}
              {SIDE_ANGLES.map((deg) => (
                <div
                  key={deg}
                  style={{
                    position: 'absolute',
                    left: -BD / 2,
                    top: -BH / 2,
                    width: BD,
                    height: BH,
                    transform: `rotateY(${deg}deg) translateZ(${BW / 2}px)`,
                    background: 'linear-gradient(180deg,#2c2a30,#1a191d)',
                    border: METAL_BORDER,
                  }}
                />
              ))}

              {/* Mini divider cards */}
              {cards.map((card) => (
                <motion.div
                  key={card.label}
                  style={{
                    position: 'absolute',
                    left: -card.width / 2,
                    top: BH / 2 - card.height,
                    width: card.width,
                    height: card.height,
                    z: card.z,
                    transformOrigin: '50% 100%',
                    background: `linear-gradient(180deg, ${card.color}, ${card.color}cc)`,
                    borderRadius: '4px 4px 0 0',
                    borderTop: `3px solid ${card.isLead ? glow : 'rgba(255,255,255,0.25)'}`,
                  }}
                  animate={{
                    y: open ? -(card.isLead ? 50 : 24 + (card.index % 3) * 9) : 0,
                    rotateX: open ? 5 + card.index * 2.5 : 0,
                    boxShadow: open && card.isLead ? `0 -6px 24px ${glow}` : '0 0 0 transparent',
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 170,
                    damping: 15,
                    delay: open ? card.index * 0.045 : (safeCount - card.index) * 0.02,
                  }}
                >
                  <span className="absolute left-2 top-1.5 text-[9px] font-medium tracking-[0.12em] text-black/45">
                    {card.label}
                  </span>
                </motion.div>
              ))}

              {/* Front face with engraved index number */}
              <div
                style={{
                  position: 'absolute',
                  left: -BW / 2,
                  top: -BH / 2,
                  width: BW,
                  height: BH,
                  transform: `translateZ(${BD / 2}px)`,
                  background: 'linear-gradient(180deg,#34323a 0%,#1d1c21 60%,#141317 100%)',
                  border: METAL_BORDER,
                  borderRadius: '0 0 8px 8px',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.28)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 18px',
                }}
              >
                <span
                  className="font-display text-[34px] leading-none text-white/15"
                  style={{ textShadow: '0 -1px 0 rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.12)' }}
                >
                  {number}
                </span>
                <span
                  className="h-5 w-12 rounded-sm"
                  style={{
                    background: 'linear-gradient(180deg,#e2c58f,#8f6a2f)',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)',
                  }}
                />
              </div>

              {/* Hinged lid: closed = 97°, open = 205° */}
              <motion.div
                style={{
                  position: 'absolute',
                  left: -BW / 2,
                  top: -BH / 2,
                  width: BW,
                  height: BD,
                  transformOrigin: '50% 0%',
                  transformStyle: 'preserve-3d',
                  z: -BD / 2,
                }}
                initial={false}
                animate={{ rotateX: open ? 205 : 97 }}
                transition={{ type: 'spring', stiffness: 110, damping: 13 }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backfaceVisibility: 'hidden',
                    borderRadius: 6,
                    background: 'linear-gradient(165deg,#3d3b42,#1c1b20)',
                    border: METAL_BORDER,
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <span className="font-display text-[38px] leading-none text-white/10">{number}</span>
                </div>
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    transform: 'rotateY(180deg)',
                    backfaceVisibility: 'hidden',
                    borderRadius: 6,
                    background: `linear-gradient(180deg, ${glow}55, #231f1c)`,
                    border: `1px solid ${glow}66`,
                  }}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </button>

      {/* Labels & active state pill */}
      <div className="mt-1 w-full px-1 text-center sm:mt-3 sm:px-0">
        <h3 className="font-display text-[15px] font-medium leading-tight sm:text-[24px]">{title}</h3>
        <p className="mt-1 text-[10.5px] leading-snug tracking-wide text-muted sm:mt-1.5 sm:text-[12.5px]">
          {subtitle}
        </p>

        <div className="mt-2.5 h-6 sm:mt-4 sm:h-7">
          <AnimatePresence mode="wait">
            {active ? (
              <motion.span
                key="pill"
                layoutId={pillId}
                className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[8.5px] font-medium tracking-[0.14em] sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[10px] sm:tracking-[0.2em]"
                style={{ borderColor: glow, boxShadow: `0 0 18px ${glow}55`, color: 'var(--fg)' }}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: glow, boxShadow: `0 0 8px ${glow}` }}
                />
                ACTIVE · OPEN
              </motion.span>
            ) : (
              <span className="text-[8.5px] tracking-[0.14em] text-muted/70 sm:text-[10px] sm:tracking-[0.2em]">
                <span className="sm:hidden">TAP TO OPEN</span>
                <span className="hidden sm:inline">HOVER TO OPEN</span>
              </span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </article>
  )
}

export default memo(ArchiveCrateComponent)