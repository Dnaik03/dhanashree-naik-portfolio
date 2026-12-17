// ============================================================
//  Beyond.tsx — "05 / BEYOND WORK"
//  4 lid-opening crates → detail cards for the active crate.
//  All text lives in src/data/beyondWorkData.ts
// ============================================================
import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  beyondCrates,
  beyondIntro,
  creativeVenture,
  DEFAULT_CRATE,
  leadership,
  patent,
  volunteering,
  type Activity,
  type BeyondCrateId,
} from '../data/beyondWorkData'
import ArchiveCrate from './ArchiveCrate'

// ---------- Editorial card used by Volunteering + Leadership ----------
function ActivityCard({ a, index }: { a: Activity; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="flex h-full flex-col rounded-2xl border border-line p-7 transition-colors duration-300 hover:border-accent/70 md:p-8"
      style={{ background: 'color-mix(in srgb, var(--fg) 2.5%, transparent)' }}
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">{a.period}</p>
      <h3 className="mt-4 font-display text-[clamp(1.5rem,2.2vw,1.9rem)] font-medium leading-tight">{a.title}</h3>
      <p className="mt-2 text-[13.5px] text-muted">{a.role}</p>
      <p className="mt-5 flex-1 text-[14.5px] leading-relaxed">{a.summary}</p>
      <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
        {a.tags.map((t) => (
          <li key={t} className="rounded-full border border-line px-3 py-1.5 text-[11.5px] tracking-wide text-muted">
            {t}
          </li>
        ))}
      </ul>
    </motion.article>
  )
}

// ---------- Crate 02: three cards on a timeline ----------
function LeadershipTimeline() {
  return (
    <div className="relative">
      <span className="absolute left-0 right-0 top-[6px] hidden h-px bg-line lg:block" aria-hidden />
      <div className="grid gap-6 lg:grid-cols-3">
        {leadership.map((a, i) => (
          <div key={a.id} className="relative lg:pt-9">
            <span
              className="absolute left-0 top-0 hidden h-3.5 w-3.5 rounded-full bg-accent lg:block"
              style={{ boxShadow: '0 0 0 4px color-mix(in srgb, var(--accent) 22%, transparent), 0 0 16px var(--accent)' }}
            />
            <ActivityCard a={a} index={i} />
          </div>
        ))}
      </div>
    </div>
  )
}

// ---------- Crate 03: patent dossier ----------
function PatentDossier() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto max-w-[980px] rounded-3xl border border-line p-2.5"
      style={{ background: 'color-mix(in srgb, var(--fg) 2.5%, transparent)' }}
    >
      <div className="relative overflow-hidden rounded-[1.25rem] border border-accent/50 p-7 md:p-12">
        {/* amber seal */}
        <motion.div
          initial={{ scale: 1.6, rotate: -30, opacity: 0 }}
          animate={{ scale: 1, rotate: -10, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 160, damping: 13, delay: 0.35 }}
          className="absolute right-5 top-5 hidden sm:block"
          aria-hidden
        >
          <svg width="116" height="116" viewBox="0 0 116 116">
            <defs>
              <radialGradient id="sealGrad" cx="35%" cy="30%">
                <stop offset="0" stopColor="#E9D3A4" />
                <stop offset="0.55" stopColor="#C89D5C" />
                <stop offset="1" stopColor="#8F6A2F" />
              </radialGradient>
              <path id="sealRing" d="M58 58 m-39 0 a39 39 0 1 1 78 0 a39 39 0 1 1 -78 0" />
            </defs>
            <circle cx="58" cy="58" r="55" fill="url(#sealGrad)" />
            <circle cx="58" cy="58" r="49" fill="none" stroke="#5c3f12" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="2 3" />
            <circle cx="58" cy="58" r="30" fill="none" stroke="#5c3f12" strokeOpacity="0.5" strokeWidth="1.2" />
            <text fontSize="9.5" fontWeight="700" letterSpacing="3" fill="#4a3210">
              <textPath href="#sealRing" startOffset="0">
                PUBLISHED · INDIAN PATENT OFFICE ·
              </textPath>
            </text>
            <path d="M58 40 63 53l14 1-11 9 4 14-12-8-12 8 4-14-11-9 14-1z" fill="#4a3210" fillOpacity="0.8" />
          </svg>
        </motion.div>

        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted">{patent.dossierLabel}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent px-3.5 py-1.5 text-[11.5px] font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" style={{ boxShadow: '0 0 8px var(--accent)' }} />
            {patent.status}
          </span>
          <span className="rounded-full border border-line px-3.5 py-1.5 text-[11.5px] text-muted">{patent.office}</span>
        </div>

        <h3 className="mt-8 max-w-[760px] font-display text-[clamp(1.6rem,3vw,2.4rem)] font-medium leading-[1.18] sm:pr-24">{patent.title}</h3>

        <dl className="mt-10 grid border-y border-line md:grid-cols-3">
          {patent.meta.map((m, i) => (
            <div key={m.label} className={`px-1 py-6 md:px-6 ${i > 0 ? 'border-t border-line md:border-l md:border-t-0' : 'md:pl-0'}`}>
              <dt className="text-[10px] font-medium uppercase tracking-[0.26em] text-muted">{m.label}</dt>
              <dd className="mt-2.5 text-[14.5px] leading-snug">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.article>
  )
}

// ---------- Crate 04: coming soon with a dot constellation ----------
function ComingSoon() {
  // fixed dots so the constellation never shuffles between renders
  const dots = useMemo(
    () => [
      [8, 22], [20, 62], [31, 30], [44, 70], [53, 18], [64, 52], [76, 26], [88, 64], [95, 36], [14, 84], [60, 88], [38, 8],
    ],
    [],
  )
  const lines = [[0, 2], [2, 4], [4, 6], [6, 8], [1, 3], [3, 5], [5, 7], [2, 5], [0, 1], [9, 1], [10, 7], [11, 4]]

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto max-w-[980px] overflow-hidden rounded-3xl border border-line px-7 py-16 text-center md:px-16 md:py-24"
      style={{ background: 'color-mix(in srgb, var(--fg) 2.5%, transparent)' }}
    >
      {/* dot constellation */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {lines.map(([a, b], i) => (
          <line key={i} x1={dots[a][0]} y1={dots[a][1]} x2={dots[b][0]} y2={dots[b][1]} stroke="var(--accent)" strokeOpacity="0.22" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {dots.map(([x, y], i) => (
        <motion.span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-accent"
          style={{ left: `${x}%`, top: `${y}%` }}
          animate={{ opacity: [0.25, 0.9, 0.25], scale: [1, 1.5, 1] }}
          transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.3, ease: 'easeInOut' }}
          aria-hidden
        />
      ))}

      <div className="relative">
        <span className="inline-block rounded-full bg-accent px-4 py-1.5 text-[11px] font-semibold tracking-[0.26em] text-[#0E0E11]">{creativeVenture.badge}</span>
        <h3 className="mx-auto mt-8 max-w-[640px] font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.08]">{creativeVenture.title}</h3>
        <p className="mx-auto mt-5 max-w-[520px] text-[15.5px] leading-relaxed text-muted">{creativeVenture.subtitle}</p>
        <a href={creativeVenture.link.href} data-cursor="CONTACT" className="mt-9 inline-block border-b border-accent pb-1 text-[13.5px] font-medium tracking-wide transition-colors hover:text-accent">
          {creativeVenture.link.label}
        </a>
      </div>
    </motion.article>
  )
}

export default function Beyond() {
  const [active, setActive] = useState<BeyondCrateId>(DEFAULT_CRATE)

  const counts: Record<BeyondCrateId, number> = {
    volunteering: volunteering.length,
    leadership: leadership.length,
    patent: 1,
    creative: 1,
  }

  return (
    <section id="beyond" className="relative scroll-mt-16 px-4 py-20 sm:px-6 md:px-16 md:py-36">
      <div className="mx-auto max-w-[1240px]">
        <p className="text-[12px] font-medium tracking-[0.28em] text-muted">{beyondIntro.eyebrow}</p>
        <h2 className="mt-5 max-w-[820px] font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.01em]">{beyondIntro.subtitle}</h2>

        {/* the four crates — 2x2 on mobile, original on sm+ */}
        <div className="mt-8 grid grid-cols-2 gap-x-2 gap-y-6 sm:mt-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
          {beyondCrates.map((c) => (
            <ArchiveCrate
              key={c.id}
              number={c.number}
              title={c.title}
              subtitle={c.subtitle}
              count={counts[c.id]}
              glow={c.glow}
              cardColors={c.cardColors}
              active={active === c.id}
              onSelect={() => setActive(c.id)}
              pillId="beyondActivePill"
            />
          ))}
        </div>

        {/* details for the active crate */}
        <div className="mt-10 md:mt-20">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: 'easeOut' }}>
              {active === 'volunteering' && (
                <div className="grid gap-6 md:grid-cols-2">
                  {volunteering.map((a, i) => (
                    <ActivityCard key={a.id} a={a} index={i} />
                  ))}
                </div>
              )}
              {active === 'leadership' && <LeadershipTimeline />}
              {active === 'patent' && <PatentDossier />}
              {active === 'creative' && <ComingSoon />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
