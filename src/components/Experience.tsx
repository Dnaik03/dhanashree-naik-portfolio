// ============================================================
//  Experience.tsx — "03 / EXPERIENCE & EDUCATION"
//  Left (7 cols): expandable work ledger on a timeline.  Right (5 cols): sticky education cards.
//  Includes cursor-following surprise memory reveal on hover.
// ============================================================
import { useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { education, productDomains, roles, type EducationItem, type Role } from '../data/experienceData'
import { ArrowIcon, PillarIcons } from './Icons'

interface ActiveMemory {
  image: string
  caption?: string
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

  const handleEnter = () => {
    if (role.memoryImage) {
      onMemoryEnter({ image: role.memoryImage, caption: role.memoryCaption ?? role.company })
    }
  }

  return (
    <div className="relative min-w-0 pl-8 sm:pl-9 md:pl-12">
      {/* glowing timeline node */}
      <span
        className="absolute left-0 top-9 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-accent"
        style={{ boxShadow: '0 0 0 4px color-mix(in srgb, var(--accent) 22%, transparent), 0 0 18px var(--accent)' }}
      />

      <article
        onMouseEnter={handleEnter}
        onMouseLeave={onMemoryLeave}
        className="min-w-0 overflow-hidden rounded-2xl border border-line p-5 sm:p-6 md:p-8"
        style={{ background: 'color-mix(in srgb, var(--fg) 2.5%, transparent)' }}
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
              {role.period}
              {role.duration && <span className="ml-2 text-muted">· {role.duration}</span>}
            </p>
            <h3 className="mt-3 break-words font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-medium leading-tight">
              {role.company}
            </h3>
            <p className="mt-1 text-[15px]">{role.role}</p>
            {role.project && <p className="mt-1 text-[13px] text-muted">Project: {role.project}</p>}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {role.link && (
              <a
                href={role.link.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Visit ↗"
                className="inline-flex items-center gap-1.5 rounded-full border border-fg px-4 py-2 text-[12.5px] font-medium transition-colors hover:bg-fg hover:text-bg"
              >
                {role.link.label} <ArrowIcon width={14} height={14} />
              </a>
            )}
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              data-cursor={open ? 'COLLAPSE' : 'EXPAND'}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-[15px] transition-colors hover:border-fg"
              aria-label={open ? 'Collapse details' : 'Expand details'}
            >
              <motion.span animate={{ rotate: open ? 180 : 0 }}>⌄</motion.span>
            </button>
          </div>
        </div>

        {/* Product pill strip */}
        {role.products && (
          <div
            className="mt-6 min-w-0 rounded-xl border border-accent/50 p-4"
            style={{ background: 'color-mix(in srgb, var(--accent) 8%, transparent)' }}
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">{role.products.title}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {role.products.products.map((p) => (
                <li key={p} className="max-w-full">
                  <button
                    onPointerEnter={() => setHovered(p)}
                    onPointerLeave={() => setHovered(null)}
                    onFocus={() => setHovered(p)}
                    onBlur={() => setHovered(null)}
                    className="rounded-full border border-line bg-bg px-3.5 py-1.5 text-left text-[12.5px] leading-snug transition-colors hover:border-accent"
                  >
                    {p}
                  </button>
                </li>
              ))}
            </ul>
            {/* min-h instead of fixed h-4 prevents wrapping text from overflowing the card border */}
            <p className="mt-3 min-h-[1.25rem] text-[12px] leading-relaxed text-muted">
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
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {role.pillars.map((p) => {
                  const Icon = PillarIcons[p.icon]
                  return (
                    <div key={p.title} className="group min-w-0 rounded-xl border border-line p-5 transition-colors hover:border-accent/70">
                      <span
                        className="grid h-9 w-9 place-items-center rounded-lg text-accent"
                        style={{ background: 'color-mix(in srgb, var(--accent) 12%, transparent)' }}
                      >
                        <Icon width={18} height={18} />
                      </span>
                      <p className="mt-4 break-words text-[14.5px] font-medium leading-snug">{p.title}</p>
                      <p className="mt-2 break-words text-[13px] leading-relaxed text-muted">{p.body}</p>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </div>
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
  const handleEnter = () => {
    if (item.memoryImage) {
      onMemoryEnter({ image: item.memoryImage, caption: item.memoryCaption ?? item.degree })
    }
  }

  return (
    <motion.div
      whileHover={{ y: -3 }}
      onMouseEnter={handleEnter}
      onMouseLeave={onMemoryLeave}
      className={`min-w-0 rounded-2xl border p-6 md:p-7 ${item.featured ? 'border-accent' : 'border-line'}`}
      style={{
        background: item.featured ? 'color-mix(in srgb, var(--accent) 7%, transparent)' : 'transparent',
        boxShadow: item.featured ? '0 0 0 4px color-mix(in srgb, var(--accent) 10%, transparent)' : undefined,
      }}
    >
      {item.badge && (
        <span className="inline-block rounded-full bg-accent px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#0E0E11]">
          {item.badge}
        </span>
      )}
      <h3 className={`break-words font-display text-[23px] font-medium leading-snug ${item.badge ? 'mt-4' : ''}`}>
        {item.degree}
      </h3>
      <p className="mt-2 break-words text-[14px] leading-relaxed">{item.institution}</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <span className="text-[12.5px] text-muted">{item.period}</span>
        <span className="rounded-full border border-accent px-3.5 py-1.5 text-[12px] font-medium">{item.score}</span>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const [activeMemory, setActiveMemory] = useState<ActiveMemory | null>(null)

  const cursorX = useMotionValue(-300)
  const cursorY = useMotionValue(-300)
  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28 })
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28 })

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    cursorX.set(e.clientX + 20)
    cursorY.set(e.clientY + 20)
  }

  return (
    <section
      id="experience"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setActiveMemory(null)}
      className="relative scroll-mt-16 overflow-x-clip px-6 py-28 md:px-16 md:py-36"
    >
      {/* Floating cursor surprise memory box */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            key={activeMemory.image}
            initial={{ opacity: 0, scale: 0.86, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, scale: 0.86, rotate: 2 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ left: smoothX, top: smoothY }}
            className="pointer-events-none fixed z-[65] hidden w-[196px] overflow-hidden rounded-2xl border border-line bg-bg p-2 shadow-[0_20px_50px_rgba(0,0,0,0.22)] md:block"
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-black/5">
              <img
                src={activeMemory.image}
                alt={activeMemory.caption ?? 'Experience memory'}
                className="h-full w-full object-cover"
              />
            </div>
            {activeMemory.caption && (
              <p className="truncate px-1.5 pt-2 pb-0.5 text-center text-[10.5px] font-medium tracking-[0.14em] text-muted uppercase">
                {activeMemory.caption}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-[1140px]">
        <p className="text-[12px] font-medium tracking-[0.28em] text-muted">03 / EXPERIENCE &amp; EDUCATION</p>
        <h2 className="mt-5 max-w-[760px] font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.01em]">
          Hands-on product work, backed by an <em className="italic text-accent">AI/ML</em> foundation.
        </h2>

        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          {/* Work experience */}
          <div className="min-w-0 lg:col-span-7">
            <div className="relative space-y-8">
              <span className="absolute bottom-0 left-0 top-0 w-px bg-line" aria-hidden />
              {roles.map((r) => (
                <RoleCard
                  key={r.id}
                  role={r}
                  onMemoryEnter={setActiveMemory}
                  onMemoryLeave={() => setActiveMemory(null)}
                />
              ))}
            </div>
          </div>

          {/* Education (sticky) */}
          <aside className="min-w-0 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">Academic Foundation</p>
              <div className="mt-5 space-y-5">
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