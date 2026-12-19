// ============================================================
//  Experience.tsx — "03 / EXPERIENCE & EDUCATION"
//  Left (7 cols): expandable work ledger on a timeline.
//  Right (5 cols): sticky education cards.
//  Header-triggered cursor-following memory reveal so body text stays unobstructed.
// ============================================================
import { useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import {
  education,
  productDomains,
  roles,
  type EducationItem,
  type Role,
} from '../data/experienceData'
import { ArrowIcon, PillarIcons } from './Icons'

interface ActiveMemory {
  image: string
  caption?: string
  alt: string
}

function PolaroidCard({
  memory,
  className = '',
}: {
  memory: ActiveMemory
  className?: string
}) {
  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-line bg-bg p-2 shadow-[0_22px_55px_rgba(0,0,0,0.24)] ${className}`}
    >
      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-black/5">
        <img
          src={memory.image}
          alt={memory.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      {memory.caption && (
        <figcaption className="truncate px-1.5 pt-2 pb-0.5 text-center text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
          {memory.caption}
        </figcaption>
      )}
    </figure>
  )
}

function RoleCard({
  role,
  onMemoryEnter,
  onMemoryLeave,
}: {
  role: Role
  onMemoryEnter: (mem: ActiveMemory) => void
  onMemoryLeave: () => void
}) {
  const [open, setOpen] = useState(true)
  const [hovered, setHovered] = useState<string | null>(null)

  const memoryPayload: ActiveMemory | null = role.memoryImage
    ? {
      image: role.memoryImage,
      caption: role.memoryCaption ?? role.company,
      alt: role.memoryAlt ?? `${role.company} memory photo`,
    }
    : null

  return (
    <li className="relative min-w-0 pl-6 sm:pl-9 md:pl-12">
      {/* glowing timeline node */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-9 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-accent"
        style={{
          boxShadow:
            '0 0 0 4px color-mix(in srgb, var(--accent) 22%, transparent), 0 0 18px var(--accent)',
        }}
      />

      <article
        className="min-w-0 overflow-hidden rounded-2xl border border-line p-4 sm:p-6 md:p-8"
        style={{ background: 'color-mix(in srgb, var(--fg) 2.5%, transparent)' }}
      >
        {/* Header — hover memory triggers here so reading the 2x2 grid stays unobstructed */}
        <header
          onMouseEnter={() => memoryPayload && onMemoryEnter(memoryPayload)}
          onMouseLeave={onMemoryLeave}
          className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:gap-4"
        >
          <div className="w-full min-w-0 sm:w-auto sm:flex-1">
            <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-accent sm:text-[11px] sm:tracking-[0.22em]">
              {role.period}
              {role.duration && (
                <span className="ml-2 text-muted">· {role.duration}</span>
              )}
            </p>
            <h3 className="mt-2.5 break-words font-display text-[clamp(1.45rem,6vw,2.2rem)] font-medium leading-tight sm:mt-3">
              {role.company}
            </h3>
            <p className="mt-1 break-words text-[14px] sm:text-[15px]">
              {role.role}
            </p>
            {role.project && (
              <p className="mt-1 break-words text-[12.5px] text-muted sm:text-[13px]">
                Project: {role.project}
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {role.link && (
              <a
                href={role.link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${role.link.label} (opens in a new tab)`}
                data-cursor="Visit ↗"
                className="inline-flex items-center gap-1.5 rounded-full border border-fg px-3.5 py-1.5 text-[12px] font-medium transition-colors hover:bg-fg hover:text-bg sm:px-4 sm:py-2 sm:text-[12.5px]"
              >
                {role.link.label} <ArrowIcon width={14} height={14} />
              </a>
            )}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              data-cursor={open ? 'COLLAPSE' : 'EXPAND'}
              className="grid h-8 w-8 place-items-center rounded-full border border-line text-[15px] transition-colors hover:border-fg sm:h-9 sm:w-9"
              aria-label={open ? `Collapse ${role.company} details` : `Expand ${role.company} details`}
            >
              <motion.span animate={{ rotate: open ? 180 : 0 }} aria-hidden="true">
                ⌄
              </motion.span>
            </button>
          </div>
        </header>

        {/* Product pill strip */}
        {role.products && (
          <div
            className="mt-5 min-w-0 rounded-xl border border-accent/50 p-3.5 sm:mt-6 sm:p-4"
            style={{
              background: 'color-mix(in srgb, var(--accent) 8%, transparent)',
            }}
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
              {role.products.title}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Shipped products">
              {role.products.products.map((p) => (
                <li key={p} className="max-w-full">
                  <button
                    type="button"
                    onPointerEnter={() => setHovered(p)}
                    onPointerLeave={() => setHovered(null)}
                    onFocus={() => setHovered(p)}
                    onBlur={() => setHovered(null)}
                    onClick={() => setHovered((cur) => (cur === p ? null : p))}
                    aria-pressed={hovered === p}
                    className="rounded-full border border-line bg-bg px-3.5 py-1.5 text-left text-[12.5px] leading-snug transition-colors hover:border-accent"
                  >
                    {p}
                  </button>
                </li>
              ))}
            </ul>
            <p
              aria-live="polite"
              className="mt-3 min-h-[1.25rem] text-[12px] leading-relaxed text-muted"
            >
              {hovered
                ? productDomains[hovered]
                : 'Library · digital identity · software lifecycle · zoological systems · industrial manufacturing · workforce'}
            </p>
          </div>
        )}

        {/* 2x2 pillars */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2">
                {role.pillars.map((p) => {
                  const Icon = PillarIcons[p.icon]
                  return (
                    <div
                      key={p.title}
                      className="group min-w-0 rounded-xl border border-line p-4 transition-colors hover:border-accent/70 sm:p-5"
                    >
                      <span
                        aria-hidden="true"
                        className="grid h-9 w-9 place-items-center rounded-lg text-accent"
                        style={{
                          background:
                            'color-mix(in srgb, var(--accent) 12%, transparent)',
                        }}
                      >
                        <Icon width={18} height={18} />
                      </span>
                      <h4 className="mt-3.5 break-words text-[14px] font-medium leading-snug sm:mt-4 sm:text-[14.5px]">
                        {p.title}
                      </h4>
                      <p className="mt-1.5 break-words text-[12.5px] leading-relaxed text-muted sm:mt-2 sm:text-[13px]">
                        {p.body}
                      </p>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </li>
  )
}

function EducationCard({
  item,
  onMemoryEnter,
  onMemoryLeave,
}: {
  item: EducationItem
  onMemoryEnter: (mem: ActiveMemory) => void
  onMemoryLeave: () => void
}) {
  const memoryPayload: ActiveMemory | null = item.memoryImage
    ? {
      image: item.memoryImage,
      caption: item.memoryCaption ?? item.degree,
      alt: item.memoryAlt ?? `${item.degree} memory photo`,
    }
    : null

  return (
    <motion.article
      whileHover={{ y: -3 }}
      onMouseEnter={() => memoryPayload && onMemoryEnter(memoryPayload)}
      onMouseLeave={onMemoryLeave}
      className={`min-w-0 rounded-2xl border p-5 sm:p-6 md:p-7 ${item.featured ? 'border-accent' : 'border-line'
        }`}
      style={{
        background: item.featured
          ? 'color-mix(in srgb, var(--accent) 7%, transparent)'
          : 'transparent',
        boxShadow: item.featured
          ? '0 0 0 4px color-mix(in srgb, var(--accent) 10%, transparent)'
          : undefined,
      }}
    >
      {item.badge && (
        <span className="inline-block rounded-full bg-accent px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#0E0E11]">
          {item.badge}
        </span>
      )}
      <h3
        className={`break-words font-display text-[20px] font-medium leading-snug sm:text-[23px] ${item.badge ? 'mt-3.5 sm:mt-4' : ''
          }`}
      >
        {item.degree}
      </h3>
      <p className="mt-2 break-words text-[13.5px] leading-relaxed sm:text-[14px]">
        {item.institution}
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3.5 sm:mt-5 sm:gap-3 sm:pt-4">
        <span className="text-[12px] text-muted sm:text-[12.5px]">
          {item.period}
        </span>
        <span className="rounded-full border border-accent px-3 py-1 text-[11.5px] font-medium sm:px-3.5 sm:py-1.5 sm:text-[12px]">
          {item.score}
        </span>
      </div>
    </motion.article>
  )
}

export default function Experience() {
  const [activeMemory, setActiveMemory] = useState<ActiveMemory | null>(null)

  const cursorX = useMotionValue(-300)
  const cursorY = useMotionValue(-300)
  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28 })
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28 })

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    cursorX.set(e.clientX + 24)
    cursorY.set(e.clientY + 24)
  }

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setActiveMemory(null)}
      className="relative scroll-mt-16 overflow-x-clip px-4 py-20 sm:px-6 md:px-16 md:py-36"
    >
      {/* Floating cursor-following polaroid (desktop hover on card headers & education) */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            key={activeMemory.image}
            initial={{ opacity: 0, scale: 0.86, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, scale: 0.86, rotate: 2 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ left: smoothX, top: smoothY }}
            className="pointer-events-none fixed z-[65] hidden w-[160px] md:block lg:w-[184px]"
          >
            <PolaroidCard memory={activeMemory} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-[1140px]">
        <p className="text-[12px] font-medium tracking-[0.28em] text-muted">
          03 / EXPERIENCE &amp; EDUCATION
        </p>
        <h2
          id="experience-heading"
          className="mt-5 max-w-[760px] font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.01em]"
        >
          Hands-on product work, backed by an{' '}
          <em className="italic text-accent">AI/ML</em> foundation.
        </h2>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Work experience */}
          <div className="min-w-0 lg:col-span-7">
            <ol className="relative space-y-6 sm:space-y-8" aria-label="Work experience">
              <span
                className="absolute bottom-0 left-0 top-0 w-px bg-line"
                aria-hidden="true"
              />
              {roles.map((r) => (
                <RoleCard
                  key={r.id}
                  role={r}
                  onMemoryEnter={setActiveMemory}
                  onMemoryLeave={() => setActiveMemory(null)}
                />
              ))}
            </ol>
          </div>

          {/* Education (sticky) */}
          <aside className="min-w-0 lg:col-span-5" aria-label="Academic Foundation">
            <div className="lg:sticky lg:top-28">
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">
                Academic Foundation
              </p>
              <div className="mt-4 space-y-4 sm:mt-5 sm:space-y-5">
                {education.map((e) => (
                  <EducationCard
                    key={e.id}
                    item={e}
                    onMemoryEnter={setActiveMemory}
                    onMemoryLeave={() => setActiveMemory(null)}
                  />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}