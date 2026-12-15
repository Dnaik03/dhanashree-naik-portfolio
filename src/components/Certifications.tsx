// ============================================================
//  Certifications.tsx — horizontal carousel of rolled "degree scrolls"
//  Hover: the scroll unties/unrolls a little.  Click: a parchment unrolls in a modal.
//  Data: src/data/certificationsData.ts (append new certificates there)
// ============================================================
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { certifications, type Certification } from '../data/certificationsData'
import { ArrowIcon } from './Icons'

const BRASS = 'linear-gradient(135deg,#f0d9a8,#c89d5c 45%,#8f6a2f)'

function getSealConfig(raw: string): { label: string; sizeClass: string } {
  const cleaned = raw.trim().replace(/\s+/g, ' ')

  const words = cleaned.split(' ')
  const candidate =
    cleaned.length > 7 && words.length > 1
      ? words.map((w) => w[0]).join('')
      : cleaned

  if (candidate.length <= 3) return { label: candidate, sizeClass: 'text-[10px] tracking-[0.06em]' }
  if (candidate.length <= 5) return { label: candidate, sizeClass: 'text-[8.5px] tracking-[0.03em]' }
  if (candidate.length <= 7) return { label: candidate, sizeClass: 'text-[7.5px] tracking-[0.02em]' }

  return { label: candidate.slice(0, 8), sizeClass: 'text-[6.5px] tracking-tight' }
}

function CertifiedStampBadge() {
  return (
    <div
      aria-label="Certified credential"
      title="Certified Credential"
      className="relative grid h-[72px] w-[72px] shrink-0 rotate-[-10deg] place-items-center rounded-full border-[2.5px] border-[#9b2c2c] bg-[#f8efe0]/85 text-[#9b2c2c] shadow-sm select-none"
    >
      <span className="grid h-[60px] w-[60px] place-items-center rounded-full border border-dashed border-[#9b2c2c]/80">
        <span className="text-[6.5px] leading-none tracking-[0.22em]">★ ★ ★</span>
        <span className="text-[6.5px] leading-none tracking-[0.22em]">★ ★ ★</span>
      </span>

      <span className="absolute inset-x-[-4px] rotate-[-6deg] rounded-[3px] border border-[#9b2c2c] bg-[#9b2c2c] px-1.5 py-[2px] text-center text-[8px] font-black uppercase tracking-[0.14em] text-[#fbf5ea]">
        CERTIFIED
      </span>
    </div>
  )
}

function RolledScroll({ cert, onOpen }: { cert: Certification; onOpen: () => void }) {
  const [hover, setHover] = useState(false)
  const seal = getSealConfig(cert.short)

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      data-cursor="UNROLL"
      className="group flex w-[300px] shrink-0 snap-start flex-col text-left"
    >
      <div className="relative h-[176px] w-full shrink-0">
        {/* display tray */}
        <div
          className="absolute inset-x-0 bottom-0 h-11 rounded-xl border"
          style={{
            background: 'var(--nav-track)',
            borderColor: 'var(--nav-track-border)',
            boxShadow: 'var(--nav-track-shadow)',
          }}
        />

        {/* warm glow */}
        <motion.div
          className="pointer-events-none absolute inset-x-6 top-10 h-20 rounded-full blur-2xl"
          style={{ background: 'var(--accent)' }}
          animate={{ opacity: hover ? 0.4 : 0 }}
        />

        {/* unrolled sliver that appears on hover */}
        <motion.div
          className="pointer-events-none absolute left-9 right-9 top-[112px] origin-top overflow-hidden rounded-b-md"
          style={{ background: 'linear-gradient(180deg,#f3ead2,#e6d9b6)' }}
          animate={{ height: hover ? 34 : 0 }}
          transition={{ type: 'spring', stiffness: 160, damping: 16 }}
        >
          <div className="mx-4 mt-3 h-1 rounded-full bg-black/15" />
          <div className="mx-4 mt-2 h-1 w-2/3 rounded-full bg-black/10" />
        </motion.div>

        {/* the roll */}
        <motion.div
          className="absolute left-5 right-5 top-14 h-[92px]"
          animate={{ y: hover ? -4 : 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 16 }}
        >
          <div
            className="absolute inset-0 rounded-md"
            style={{
              background: 'linear-gradient(180deg,#d8c9a2 0%,#f6eed9 22%,#f9f2df 45%,#e9dcbb 72%,#b9a67b 100%)',
              boxShadow: '0 8px 18px rgba(0,0,0,0.25)',
            }}
          />

          {/* rolled ends (spirals) */}
          {[-1, 1].map((side) => (
            <motion.span
              key={side}
              className="pointer-events-none absolute top-[-4px] h-[100px] w-[30px] rounded-[50%]"
              style={{
                [side === -1 ? 'left' : 'right']: -14,
                background: 'repeating-radial-gradient(ellipse at center, #b9a67b 0 1.5px, #f1e6c6 1.5px 4px)',
                boxShadow: 'inset 0 0 6px rgba(0,0,0,0.25)',
              }}
              animate={{ x: hover ? side * 7 : 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 14 }}
            />
          ))}

          {/* amber ribbon + knot */}
          <div
            className="pointer-events-none absolute left-1/2 top-[-3px] h-[98px] w-[22px] -translate-x-1/2"
            style={{
              background: 'linear-gradient(90deg,#9a7432,#e2c58f 50%,#9a7432)',
              boxShadow: '0 0 0 1px rgba(0,0,0,0.12)',
            }}
          />
          <motion.div
            className="pointer-events-none absolute left-1/2 top-[84px] h-5 w-[6px] origin-top -translate-x-[9px] rounded-b"
            style={{ background: '#c89d5c' }}
            animate={{ rotate: hover ? -22 : -8 }}
          />
          <motion.div
            className="pointer-events-none absolute left-1/2 top-[84px] h-5 w-[6px] origin-top translate-x-[3px] rounded-b"
            style={{ background: '#b2853f' }}
            animate={{ rotate: hover ? 24 : 9 }}
          />

          {/* metal seal */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 grid h-[58px] w-[58px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
            style={{
              background: BRASS,
              boxShadow: '0 3px 8px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.6)',
            }}
          >
            <span
              className={`grid h-[44px] w-[44px] place-items-center overflow-hidden rounded-full border border-[#8f6a2f]/60 px-0.5 text-center font-bold uppercase leading-none text-[#3d2a0c] ${seal.sizeClass}`}
            >
              {seal.label}
            </span>
          </div>
        </motion.div>
      </div>

      <p className="mt-4 h-4 truncate text-[10px] font-medium uppercase leading-4 tracking-[0.22em] text-accent">
        {cert.issuer}
      </p>
      <p className="mt-1.5 line-clamp-2 h-[54px] font-display text-[21px] leading-[27px]">{cert.title}</p>
    </button>
  )
}

export default function Certifications() {
  const rail = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<Certification | null>(null)

  const scroll = (dir: number) => rail.current?.scrollBy({ left: dir * 320, behavior: 'smooth' })

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const hasCourses = Boolean(open?.courses && open.courses.length > 0)

  return (
    <div className="mt-24 border-t border-line pt-14">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted">Verified Certifications</p>
        <div className="flex gap-2">
          {[
            { d: -1, l: '←' },
            { d: 1, l: '→' },
          ].map((b) => (
            <button
              key={b.l}
              type="button"
              onClick={() => scroll(b.d)}
              data-cursor={b.l}
              aria-label={b.d < 0 ? 'Scroll left' : 'Scroll right'}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-[16px] transition-colors hover:border-fg"
            >
              {b.l}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={rail}
        className="mt-8 flex flex-nowrap items-start snap-x snap-mandatory gap-8 overflow-x-auto overflow-y-hidden pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {certifications.map((c) => (
          <RolledScroll key={c.title} cert={c} onOpen={() => setOpen(c)} />
        ))}
      </div>

      {/* Unrolled credential */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] grid place-items-center bg-black/65 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <div className="relative flex max-h-[90vh] w-full max-w-[600px] flex-col" onClick={(e) => e.stopPropagation()}>
              {/* top rod */}
              <div
                className="relative z-10 mx-[-14px] h-4 shrink-0 rounded-full"
                style={{ background: BRASS, boxShadow: '0 4px 10px rgba(0,0,0,0.4)' }}
              />

              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={open.title}
                className="origin-top overflow-y-auto px-7 py-8 text-[#2a2118] md:px-11 md:py-9"
                style={{
                  background: 'linear-gradient(180deg,#f6eed9,#efe3c4 50%,#f3e9cd)',
                  boxShadow: 'inset 0 0 40px rgba(143,106,47,0.18)',
                }}
                initial={{ scaleY: 0.03, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                exit={{ scaleY: 0.03, opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.28 }}>
                  {/* Header: kicker + certified stamp */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="pt-1 text-[11px] font-medium uppercase tracking-[0.26em] text-[#8f6a2f]">
                        Certificate of completion
                      </p>
                      <h3 className="mt-2.5 font-display text-[clamp(1.7rem,3.4vw,2.35rem)] leading-tight">
                        {open.title}
                      </h3>
                      <p className="mt-2 text-[14.5px]">
                        Issued by <strong>{open.issuer}</strong>
                      </p>
                    </div>
                    <CertifiedStampBadge />
                  </div>

                  {/* Topic pills */}
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {open.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-[#8f6a2f]/50 bg-[#fbf5ea]/55 px-3 py-1 text-[11.5px]"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  {/* Included course certificates inside the unrolled scroll */}
                  {hasCourses && (
                    <div className="mt-6 rounded-xl border border-[#8f6a2f]/35 bg-[#fbf5ea]/50 p-4">
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#8f6a2f]">
                        Course Certificates Completed ({open.courses!.length})
                      </p>
                      <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                        {open.courses!.map((course) => (
                          <li
                            key={course}
                            className="flex items-start gap-2 text-[12.5px] leading-snug text-[#2a2118]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9b2c2c]" />
                            <span>{course}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Bottom bar: Verify link on left, Roll up shifted to bottom-right */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={open.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="VERIFY ↗"
                      className="inline-flex items-center gap-2 rounded-full bg-[#2a2118] px-5 py-3 text-[13px] font-medium text-[#f6eed9] transition-transform hover:scale-[1.02]"
                    >
                      Verify Credential on Coursera <ArrowIcon width={14} height={14} />
                    </a>

                    <button
                      type="button"
                      onClick={() => setOpen(null)}
                      data-cursor="CLOSE"
                      className="ml-auto rounded-full border border-[#2a2118]/50 px-5 py-2.5 text-[13px] transition-colors hover:bg-[#2a2118] hover:text-[#f6eed9]"
                    >
                      Roll up ↑
                    </button>
                  </div>
                </motion.div>
              </motion.div>

              {/* bottom rod */}
              <div
                className="relative z-10 mx-[-14px] h-4 shrink-0 rounded-full"
                style={{ background: BRASS, boxShadow: '0 4px 10px rgba(0,0,0,0.4)' }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}