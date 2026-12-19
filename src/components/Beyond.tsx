// ============================================================
//  Beyond.tsx — "05 / BEYOND WORK"
//  Colorful scrapbook bento: split Poetry + Art photo card,
//  ornamental Patent Certificate, photo-backed Leadership
//  and Volunteering cards (no counts).
// ============================================================
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  beyondIntro,
  creativeVentures,
  leadership,
  leadershipCard,
  patent,
  volunteering,
  volunteeringCard,
  type Activity,
} from '../data/beyondWorkData'

type ModalKind = 'leadership' | 'volunteering' | null

// Ornamental corner flourish for the Patent Certificate
function PaperCorner({ className }: { className: string }) {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      className={`pointer-events-none absolute text-[#B5893D] ${className}`}
      aria-hidden
    >
      <path d="M2 32V6C2 3.79 3.79 2 6 2H32" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 32V10C7 8.34 8.34 7 10 7H32" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.6" />
      <circle cx="9.5" cy="9.5" r="2" fill="currentColor" />
    </svg>
  )
}

// Draggable colorful sticker
function Sticker({
  children,
  bg,
  fg,
  rotate = -6,
  className = '',
}: {
  children: string
  bg: string
  fg: string
  rotate?: number
  className?: string
}) {
  return (
    <motion.span
      drag
      dragConstraints={{ left: -24, right: 24, top: -18, bottom: 18 }}
      dragElastic={0.45}
      whileHover={{ scale: 1.08, rotate: rotate + 4 }}
      whileTap={{ scale: 0.94 }}
      className={`inline-flex cursor-grab select-none items-center rounded-full border-2 border-black/10 px-3 py-1 text-[10.5px] font-bold tracking-[0.14em] shadow-[0_5px_0_rgba(0,0,0,0.14)] active:cursor-grabbing ${className}`}
      style={{ background: bg, color: fg, rotate }}
    >
      {children}
    </motion.span>
  )
}

function ActivityRow({ a }: { a: Activity }) {
  return (
    <article className="rounded-2xl border border-line p-5 md:p-6">
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">{a.period}</p>
      <h4 className="mt-2 font-display text-[1.25rem] font-medium leading-snug">{a.title}</h4>
      <p className="mt-1 text-[13px] text-muted">{a.role}</p>
      <p className="mt-3 text-[14px] leading-relaxed">{a.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {a.tags.map((t) => (
          <li key={t} className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted">
            {t}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Beyond() {
  const [modal, setModal] = useState<ModalKind>(null)

  return (
    <section id="beyond" className="relative scroll-mt-20 overflow-x-clip px-4 py-20 sm:px-6 md:px-16 md:py-32">
      {/* Subtle colorful ambient blobs behind the bento */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-28 h-72 w-72 rounded-full opacity-25 blur-3xl"
        style={{ background: '#E5989B' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-16 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: '#76B893' }}
      />

      <div className="relative mx-auto max-w-[1240px]">
        {/* Interesting Editorial + Sticker Heading */}
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-[12px] font-medium tracking-[0.28em] text-muted">{beyondIntro.eyebrow}</p>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.02em]">
              {beyondIntro.headlineTop}{' '}
              <span className="relative inline-block">
                <span className="relative z-10 italic text-[#231F20]">{beyondIntro.headlineHighlight}</span>
                <span
                  aria-hidden
                  className="absolute -bottom-1 -left-2 -right-2 top-1 -rotate-1 rounded-xl bg-[#F4D6C1]"
                />
              </span>
            </h2>
            <p className="mt-4 max-w-[580px] text-[15px] leading-relaxed text-muted">{beyondIntro.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Sticker bg="#F7E3E8" fg="#3B232A" rotate={-5}>
              ♡ SIDE QUESTS
            </Sticker>
            <Sticker bg="#E2EFE7" fg="#1E3A2B" rotate={4}>
              ✦ AFTER 5 
            </Sticker>
          </div>
        </div>

        {/* BENTO GRID */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:grid-rows-[minmax(250px,auto)_minmax(240px,auto)]">
          {/* LEFT HERO — Two Wide Landscape Cards Stacked (No Reel Ratio, No Subtext) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3 rounded-3xl border border-line bg-bg/80 p-3 shadow-sm lg:col-span-6 lg:row-span-2"
          >
            {/* Minimal header strip */}
            <div className="flex items-center justify-between px-2 pt-1">
              <span className="rounded-full bg-[#231F20] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F6F3E7]">
                {creativeVentures.eyebrow}
              </span>
              <span className="text-[11px] font-semibold text-accent">IG Originals</span>
            </div>

            {/* Stacked landscape bento tiles */}
            <div className="grid flex-1 grid-cols-1 gap-3">
              {creativeVentures.brands.map((brand, idx) => (
                <a
                  key={brand.id}
                  href={brand.href}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN IG"
                  className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-2xl p-5 text-white transition-transform duration-300 hover:-translate-y-0.5"
                  style={{
                    background:
                      idx === 0
                        ? 'linear-gradient(155deg, #6E3B4B 0%, #C97D8E 100%)'
                        : 'linear-gradient(155deg, #1E3A2B 0%, #3E7B57 100%)',
                  }}
                >
                  <img
                    src={brand.image}
                    alt={`${brand.name} — ${brand.badge}`}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(16,14,15,0.22) 0%, rgba(16,14,15,0.18) 45%, rgba(16,14,15,0.78) 100%)',
                    }}
                  />

                  {/* Top: Badge + Palette Dots */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#231F20]">
                      {brand.badge}
                    </span>
                    <div className="flex items-center -space-x-1" title="Brand color palette">
                      {brand.palette.map((hex) => (
                        <span
                          key={hex}
                          className="h-4 w-4 rounded-full border border-white/80 shadow-sm"
                          style={{ background: hex }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Bottom: Brand Name + Handle + Visit (No subtext) */}
                  <div className="relative z-10 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-display text-[1.7rem] font-semibold leading-none">{brand.name}</h3>
                      <p className="mt-1.5 text-[12px] font-medium text-white/85">{brand.handle}</p>
                    </div>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-[12px] font-semibold backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-[#231F20]">
                      Visit ↗
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* TOP RIGHT — Patent Publishing Certificate (unchanged) */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border border-[#C89D5C]/60 p-3 text-[#2B2318] lg:col-span-6"
            style={{
              background: 'linear-gradient(145deg, #FBF7EC 0%, #F1E6CE 100%)',
            }}
          >
            <div className="relative h-full rounded-2xl border border-[#B5893D]/45 p-6 md:p-7">
              <PaperCorner className="left-2.5 top-2.5" />
              <PaperCorner className="right-2.5 top-2.5 rotate-90" />
              <PaperCorner className="bottom-2.5 left-2.5 -rotate-90" />
              <PaperCorner className="bottom-2.5 right-2.5 rotate-180" />

              <div className="absolute right-7 top-6 hidden sm:block" aria-hidden>
                <svg width="70" height="70" viewBox="0 0 116 116">
                  <defs>
                    <radialGradient id="certSeal" cx="35%" cy="30%">
                      <stop offset="0" stopColor="#F1DCAC" />
                      <stop offset="0.55" stopColor="#C89D5C" />
                      <stop offset="1" stopColor="#8F6A2F" />
                    </radialGradient>
                  </defs>
                  <circle cx="58" cy="58" r="54" fill="url(#certSeal)" />
                  <circle cx="58" cy="58" r="46" fill="none" stroke="#5c3f12" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="3 4" />
                  <path d="M58 38 64 52l15 1-11 10 4 15-14-8-14 8 4-15-11-10 15-1z" fill="#4a3210" fillOpacity="0.82" />
                </svg>
              </div>

              <div className="px-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#8F6A2F]">
                  {patent.dossierLabel}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B5893D]/60 bg-white/60 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#5c3f12]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B5893D]" />
                    {patent.status}
                  </span>
                  <span className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#7A6642]">
                    {patent.office}
                  </span>
                </div>

                <h3 className="mt-4 max-w-[490px] font-display text-[clamp(1.15rem,1.9vw,1.42rem)] font-medium leading-snug sm:pr-16">
                  {patent.title}
                </h3>

                <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[#B5893D]/35 pt-4 sm:grid-cols-3">
                  {patent.meta.map((m) => (
                    <div key={m.label}>
                      <dt className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#8F6A2F]">{m.label}</dt>
                      <dd className="mt-0.5 text-[12px] leading-snug text-[#2B2318]">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </motion.article>

          {/* BOTTOM RIGHT A — Leadership & Activities (No subtext) */}
          <motion.button
            type="button"
            onClick={() => setModal('leadership')}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="group relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-3xl p-6 text-left text-white lg:col-span-3"
            style={{ background: 'linear-gradient(155deg, #273A6B 0%, #5B7FD6 100%)' }}
          >
            <img
              src={leadershipCard.image}
              alt="Leadership and campus roles"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(180deg, rgba(16,20,34,0.22) 0%, rgba(16,20,34,0.82) 100%)',
              }}
            />

            <span className="relative z-10 w-fit rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#273A6B]">
              {leadershipCard.eyebrow}
            </span>

            <div className="relative z-10">
              <h3 className="font-display text-[1.45rem] font-semibold leading-tight">{leadershipCard.title}</h3>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold">
                View timeline <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </motion.button>

          {/* BOTTOM RIGHT B — Volunteering / Giving Back (No subtext) */}
          <motion.button
            type="button"
            onClick={() => setModal('volunteering')}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="group relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-3xl p-6 text-left text-white lg:col-span-3"
            style={{ background: 'linear-gradient(155deg, #6E473B 0%, #C88A5B 100%)' }}
          >
            <img
              src={volunteeringCard.image}
              alt="Giving back and volunteering"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(180deg, rgba(48,28,18,0.2) 0%, rgba(48,28,18,0.82) 100%)',
              }}
            />

            <span className="relative z-10 w-fit rounded-full bg-[#FDE9D9] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#5C3422]">
              {volunteeringCard.eyebrow}
            </span>

            <div className="relative z-10">
              <h3 className="font-display text-[1.45rem] font-semibold leading-tight">{volunteeringCard.title}</h3>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold">
                Read stories <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </motion.button>
        </div>
      </div>

      {/* Modal for Leadership OR Volunteering */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82vh] w-full max-w-[760px] overflow-y-auto rounded-3xl border border-line p-6 md:p-8"
              style={{ background: 'var(--bg)' }}
            >
              <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                <h3 className="font-display text-[1.6rem] font-medium">
                  {modal === 'leadership' ? 'Leadership & Activities' : 'Giving Back & Volunteering'}
                </h3>
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="rounded-full border border-line px-3 py-1 text-[12px] font-medium hover:border-accent"
                >
                  Close
                </button>
              </div>

              <div className="mt-6 space-y-3">
                {(modal === 'leadership' ? leadership : volunteering).map((a) => (
                  <ActivityRow key={a.id} a={a} />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}