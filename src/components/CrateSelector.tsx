// ============================================================
//  CrateSelector.tsx — four 3D archival crates
//  Hover (or keyboard focus): the hinged lid swings open, the inside lights up and the
//  mini cards fan upward in a staggered wave. Click: the crate stays open (ACTIVE).
//  One mini card per project/file in that crate (6 / 2 / 1 / 4 ...).
//  Titles + subtitles come from `categories` in src/data/projectsData.ts
// ============================================================
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { categories, projects, type Category, type CrateId } from '../data/projectsData'
import { designItems } from '../data/designShowcaseData'

// Box dimensions in px (width, height, depth)
const BW = 196
const BH = 84
const BD = 92

// Rim-light colour + card colours for each crate
const THEMES: Record<CrateId, { glow: string; cards: string[] }> = {
  internship: { glow: '#C89D5C', cards: ['#2f4a9a', '#d8c7a6', '#5a4a3a', '#3b5bb5', '#6b5a48', '#c4ae86'] },
  freelance: { glow: '#2FA37A', cards: ['#1f6b50', '#d8c7a6', '#2f8a68'] },
  personal: { glow: '#C0503A', cards: ['#8a3f4d', '#d8c7a6', '#6b3b57'] },
  design: { glow: '#8B6FD6', cards: ['#5b4a9a', '#d8c7a6', '#3f6f8f', '#7a5a8a', '#c4ae86'] },
}

const metal = '1px solid rgba(255,255,255,0.16)'

function cardCount(id: CrateId) {
  if (id === 'design') return new Set(designItems.map((d) => d.category)).size
  return projects.filter((p) => p.category === id).length
}

function Crate({ crate, active, onSelect }: { crate: Category; active: boolean; onSelect: () => void }) {
  const [hover, setHover] = useState(false)
  const open = active || hover
  const theme = THEMES[crate.id]
  const n = Math.max(1, cardCount(crate.id))

  // depth slots for the mini cards (front to back)
  const step = n > 1 ? (BD - 40) / (n - 1) : 0
  const z0 = n > 1 ? -BD / 2 + 16 : -4
  const lead = Math.floor(n / 2) // the glowing, highest-lifting card
  const cw = BW - 24

  return (
    <div className="flex min-w-0 flex-col items-center">
      {/* Compact wrapper height on mobile; full 240px on sm+ */}
      <button
        type="button"
        onClick={onSelect}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        data-cursor={active ? 'OPEN' : 'OPEN'}
        aria-pressed={active}
        aria-label={`${crate.title}. ${crate.subtitle}`}
        className="relative flex h-[138px] w-full items-center justify-center sm:block sm:h-[240px] sm:max-w-[290px]"
        style={{ perspective: 1000, perspectiveOrigin: '50% 25%' }}
      >
        {/* Scale the 3D crate down on mobile (< sm) only; 100% original size on sm+ */}
        <div
          className="relative h-[240px] w-[240px] shrink-0 origin-center scale-[0.58] sm:h-full sm:w-full sm:scale-100"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* soft light on the table (2D sibling so it never flattens the 3D scene) */}
          <motion.div
            className="pointer-events-none absolute inset-x-8 bottom-4 h-20 rounded-full blur-2xl"
            style={{ background: theme.glow }}
            animate={{ opacity: open ? 0.5 : 0.1 }}
            transition={{ duration: 0.5 }}
          />

          {/* camera */}
          <motion.div
            className="absolute inset-0"
            style={{ transformStyle: 'preserve-3d' }}
            animate={{ rotateX: -30, rotateY: open ? -10 : -20 }}
            transition={{ type: 'spring', stiffness: 90, damping: 16 }}
          >
            <div className="absolute left-1/2 top-[60%]" style={{ transformStyle: 'preserve-3d' }}>
              {/* floor (lit from inside when open) */}
              <div
                style={{ position: 'absolute', left: -BW / 2, top: -BD / 2, width: BW, height: BD, transform: `rotateX(90deg) translateZ(${-BH / 2}px)`, background: '#141317' }}
              />
              <motion.div
                style={{ position: 'absolute', left: -BW / 2, top: -BD / 2, width: BW, height: BD, transform: `rotateX(90deg) translateZ(${-BH / 2 + 0.5}px)`, background: `radial-gradient(ellipse at center, ${theme.glow}, transparent 70%)` }}
                animate={{ opacity: open ? 0.9 : 0 }}
                transition={{ duration: 0.5 }}
              />

              {/* back wall (its inside faces the viewer) */}
              <div style={{ position: 'absolute', left: -BW / 2, top: -BH / 2, width: BW, height: BH, transform: `translateZ(${-BD / 2}px)`, background: 'linear-gradient(180deg,#2a282d,#19181c)', border: metal }} />
              <motion.div
                style={{ position: 'absolute', left: -BW / 2, top: -BH / 2, width: BW, height: BH, transform: `translateZ(${-BD / 2 + 0.5}px)`, background: `linear-gradient(0deg, ${theme.glow}, transparent 75%)` }}
                animate={{ opacity: open ? 0.55 : 0 }}
                transition={{ duration: 0.5 }}
              />

              {/* side walls */}
              {[-90, 90].map((deg) => (
                <div
                  key={deg}
                  style={{ position: 'absolute', left: -BD / 2, top: -BH / 2, width: BD, height: BH, transform: `rotateY(${deg}deg) translateZ(${BW / 2}px)`, background: 'linear-gradient(180deg,#2c2a30,#1a191d)', border: metal }}
                />
              ))}

              {/* mini divider cards */}
              {Array.from({ length: n }).map((_, i) => {
                const h = BH - 12 + (i % 2) * 5
                const isLead = i === lead
                const color = theme.cards[i % theme.cards.length]
                return (
                  <motion.div
                    key={i}
                    style={{
                      position: 'absolute',
                      left: -cw / 2,
                      top: BH / 2 - h,
                      width: cw,
                      height: h,
                      z: z0 + i * step,
                      transformOrigin: '50% 100%',
                      background: `linear-gradient(180deg, ${color}, ${color}cc)`,
                      borderRadius: '4px 4px 0 0',
                      borderTop: `3px solid ${isLead ? theme.glow : 'rgba(255,255,255,0.25)'}`,
                    }}
                    animate={{
                      y: open ? -(isLead ? 50 : 24 + (i % 3) * 9) : 0,
                      rotateX: open ? 5 + i * 2.5 : 0,
                      boxShadow: open && isLead ? `0 -6px 24px ${theme.glow}` : '0 0 0 transparent',
                    }}
                    transition={{ type: 'spring', stiffness: 170, damping: 15, delay: open ? i * 0.045 : (n - i) * 0.02 }}
                  >
                    <span className="absolute left-2 top-1.5 text-[9px] font-medium tracking-[0.12em] text-black/45">{String(i + 1).padStart(2, '0')}</span>
                  </motion.div>
                )
              })}

              {/* front face with engraved index number */}
              <div
                style={{
                  position: 'absolute',
                  left: -BW / 2,
                  top: -BH / 2,
                  width: BW,
                  height: BH,
                  transform: `translateZ(${BD / 2}px)`,
                  background: 'linear-gradient(180deg,#34323a 0%,#1d1c21 60%,#141317 100%)',
                  border: metal,
                  borderRadius: '0 0 8px 8px',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.28)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 18px',
                }}
              >
                <span className="font-display text-[34px] leading-none text-white/15" style={{ textShadow: '0 -1px 0 rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.12)' }}>
                  {crate.number}
                </span>
                <span className="h-5 w-12 rounded-sm" style={{ background: 'linear-gradient(180deg,#e2c58f,#8f6a2f)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)' }} />
              </div>

              {/* hinged lid: closed = 90°, resting ajar = 97°, open = 205° (swings up and back) */}
              <motion.div
                style={{ position: 'absolute', left: -BW / 2, top: -BH / 2, width: BW, height: BD, transformOrigin: '50% 0%', transformStyle: 'preserve-3d', z: -BD / 2 }}
                initial={false}
                animate={{ rotateX: open ? 205 : 97 }}
                transition={{ type: 'spring', stiffness: 110, damping: 13 }}
              >
                {/* outer face */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backfaceVisibility: 'hidden',
                    borderRadius: 6,
                    background: 'linear-gradient(165deg,#3d3b42,#1c1b20)',
                    border: metal,
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <span className="font-display text-[38px] leading-none text-white/10">{crate.number}</span>
                </div>
                {/* inner lining (warm, lit) */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    transform: 'rotateY(180deg)',
                    backfaceVisibility: 'hidden',
                    borderRadius: 6,
                    background: `linear-gradient(180deg, ${theme.glow}55, #231f1c)`,
                    border: `1px solid ${theme.glow}66`,
                  }}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </button>

      {/* Labels — compact on mobile, original on sm+ */}
      <div className="mt-1 w-full px-1 text-center sm:mt-3 sm:px-0">
        <p className="font-display text-[15px] font-medium leading-tight sm:text-[24px]">{crate.title}</p>
        <p className="mt-1 text-[10.5px] leading-snug tracking-wide text-muted sm:mt-1.5 sm:text-[12.5px]">{crate.subtitle}</p>
        <div className="mt-2.5 h-6 sm:mt-4 sm:h-7">
          <AnimatePresence>
            {active ? (
              <motion.span
                key="pill"
                layoutId="crateActivePill"
                className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[8.5px] font-medium tracking-[0.14em] sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[10px] sm:tracking-[0.2em]"
                style={{ borderColor: theme.glow, boxShadow: `0 0 18px ${theme.glow}55`, color: 'var(--fg)' }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: theme.glow, boxShadow: `0 0 8px ${theme.glow}` }} />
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
    </div>
  )
}

export default function CrateSelector({ active, onChange }: { active: CrateId; onChange: (id: CrateId) => void }) {
  return (
    <div className="mt-8 grid grid-cols-2 gap-x-2 gap-y-6 sm:mt-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
      {categories.map((c) => (
        <Crate key={c.id} crate={c} active={c.id === active} onSelect={() => onChange(c.id)} />
      ))}
    </div>
  )
}