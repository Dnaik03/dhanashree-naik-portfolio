// ============================================================
//  CaseStudy.tsx — full-screen case study view (opens over the page)
//  Content comes from src/data/projectsData.ts → the project with this `slug`.
//  Layout: sticky top bar → hero banner + 4-col metadata → sticky TOC + 7 sections → prev/next footer
// ============================================================
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { categories, categoryLabel, getProject, projects, type Project } from '../data/projectsData'
import ProjectPreview from './ProjectPreview'


const SECTIONS = [
  { id: 'insights', label: 'Key Insights' },
  { id: 'solving', label: 'What Are We Solving' },
  { id: 'solution', label: 'How Did We Solve It' },
  { id: 'considerations', label: 'Key Considerations' },
  { id: 'process', label: 'Process' },
  { id: 'final', label: 'Final Design & Live Preview' },
  { id: 'outcome', label: 'Outcome & Mockup View' },
]

interface Props {
  slug: string
  onClose: () => void
  onSwitch: (slug: string) => void
}

export default function CaseStudy({ slug, onClose, onSwitch }: Props) {
  const project = getProject(slug) as Project
  const index = projects.indexOf(project)
  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  const scroller = useRef<HTMLDivElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id)

  // Lock the page behind, close on Escape
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  // Scroll back to the top whenever the project changes
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
    setMenuOpen(false)
  }, [slug])

  // Highlight the table-of-contents entry for the section being read
  useEffect(() => {
    const root = scroller.current
    if (!root) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActiveSection(e.target.id.replace('cs-', ''))
      },
      { root, rootMargin: '-20% 0px -70% 0px' },
    )
    SECTIONS.forEach((s) => {
      const el = document.getElementById(`cs-${s.id}`)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [slug])

  const jump = (id: string) => document.getElementById(`cs-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const mockupSrc = project.outcome.mockup
  const isVideoMockup = Boolean(mockupSrc && /\.(mp4|webm|mov)(\?.*)?$/i.test(mockupSrc))
  const isMobileApp = Boolean(project.mobileImages?.length) || /\b(android|ios)\b/i.test(project.meta.platform)
  const displayDomain = project.finalDesign.liveUrl?.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

  return (
    <motion.div
      ref={scroller}
      className="fixed inset-0 z-[60] overflow-y-auto bg-bg text-fg"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---------- Top bar ---------- */}
      <div className="sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-4 md:px-10">
          <button onClick={onClose} data-cursor="BACK" className="text-[13px] font-medium tracking-wide">
            ← Back to Home
          </button>

          <div className="relative">
            <button
              onClick={() => setMenuOpen((o) => !o)}
              data-cursor="EXPLORE"
              aria-expanded={menuOpen}
              className="rounded-full border border-line px-5 py-2.5 text-[13px] tracking-wide transition-colors hover:border-fg"
            >
              Explore Other Projects {menuOpen ? '▴' : '▾'}
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full mt-3 w-[min(92vw,380px)] rounded-2xl border border-line bg-bg p-5 shadow-2xl">
                {categories.map((c) => (
                  <div key={c.id} className="mb-4 last:mb-0">
                    <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.24em] text-muted">{c.title}</p>
                    <div className="flex flex-wrap gap-2">
                      {projects
                        .filter((p) => p.category === c.id)
                        .map((p) => (
                          <button
                            key={p.slug}
                            onClick={() => onSwitch(p.slug)}
                            className={`rounded-full border px-3.5 py-1.5 text-[12px] transition-colors ${p.slug === slug ? 'border-transparent bg-fg text-bg' : 'border-line hover:border-fg'
                              }`}
                          >
                            {p.title}
                          </button>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Keyed so the content fades in again when you switch projects */}
      <motion.div key={slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
        <div className="mx-auto max-w-[1240px] px-6 pb-20 md:px-10">
          {/* ---------- Hero banner ---------- */}
          <header className="pt-12 md:pt-16">
            <div
              className="rounded-3xl p-8 text-[#FAF8F5] shadow-[0_24px_60px_rgba(0,0,0,0.18)] md:p-14"
              style={{ backgroundColor: project.color }}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/70">
                {categoryLabel[project.category]} Case Study · {project.year}
              </p>
              <h1 className="mt-5 font-display text-[clamp(2.8rem,7vw,5.8rem)] font-medium leading-[0.98] tracking-[-0.015em]">
                {project.title}
              </h1>
              <p className="mt-6 max-w-[680px] text-[17px] leading-relaxed text-white/85">{project.tagline}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/20 pt-5 text-[12.5px] text-white/80">
                <span className="rounded-full bg-white/15 px-3.5 py-1.5 font-medium tracking-wide text-white">{project.status}</span>
                <span className="max-w-[680px] leading-relaxed">
                  <span className="mr-2 text-[10px] font-medium uppercase tracking-[0.22em] text-white/55">My role</span>
                  {project.role}
                </span>
              </div>
            </div>

            {/* 4-column metadata strip */}
            <dl className="mt-8 grid grid-cols-2 border-y border-line md:grid-cols-4">
              {(
                [
                  ['Team', project.meta.team],
                  ['Timeline', project.meta.timeline],
                  ['Platform', project.meta.platform],
                  ['Company', project.meta.company],
                ] as const
              ).map(([k, v], i) => (
                <div
                  key={k}
                  className={`px-2 py-6 md:px-6 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i > 0 ? 'md:border-l md:border-line' : ''} ${i >= 2 ? 'border-t border-line md:border-t-0' : ''}`}
                >
                  <dt className="text-[10px] font-medium uppercase tracking-[0.26em] text-muted">{k}</dt>
                  <dd className="mt-2 text-[15px]">{v}</dd>
                </div>
              ))}
            </dl>
          </header>

          {/* ---------- Body: sticky TOC + sections ---------- */}
          <div className="mt-14 grid gap-12 lg:grid-cols-[220px_1fr]">
            <aside className="hidden lg:block">
              <nav className="sticky top-28">
                <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.26em] text-muted">Contents</p>
                <ul className="space-y-1 border-l border-line">
                  {SECTIONS.map((s, i) => (
                    <li key={s.id}>
                      <button
                        onClick={() => jump(s.id)}
                        className={`-ml-px block w-full border-l-2 py-2 pl-4 text-left text-[13px] transition-colors ${activeSection === s.id ? 'border-accent text-fg' : 'border-transparent text-muted hover:text-fg'
                          }`}
                      >
                        <span className="mr-2 text-[10px] text-muted">0{i + 1}</span>
                        {s.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div>
              {/* 1. Key insights */}
              <Section id="insights" n="01" title="Key Insights">
                <div className="grid gap-4 md:grid-cols-3">
                  {project.insights.map((x) => (
                    <div key={x.title} className="rounded-2xl border border-line p-6" style={{ background: 'color-mix(in srgb, var(--accent) 9%, transparent)' }}>
                      <p className="font-display text-[22px] leading-tight">{x.title}</p>
                      <p className="mt-3 text-[14px] leading-relaxed text-muted">{x.body}</p>
                    </div>
                  ))}
                </div>
              </Section>

              {/* 2. What are we solving */}
              <Section id="solving" n="02" title="What Are We Solving">
                <p className="max-w-[680px] text-[17px] leading-relaxed">{project.problem.statement}</p>
                <ul className="mt-6 grid gap-3 md:grid-cols-3">
                  {project.problem.painPoints.map((x) => (
                    <li key={x} className="rounded-xl border border-line px-5 py-4 text-[14px]">
                      <span className="mr-2 text-accent">●</span>
                      {x}
                    </li>
                  ))}
                </ul>
              </Section>

              {/* 3. How did we solve it */}
              <Section id="solution" n="03" title="How Did We Solve It">
                <p className="max-w-[680px] text-[17px] leading-relaxed">{project.solution.summary}</p>
                <ul className="mt-6 space-y-3">
                  {project.solution.points.map((x) => (
                    <li key={x} className="flex gap-3 text-[15px]">
                      <span className="text-accent">✦</span>
                      {x}
                    </li>
                  ))}
                </ul>
              </Section>

              {/* 4. Key considerations */}
              <Section id="considerations" n="04" title="Key Considerations">
                <div className="grid gap-4 md:grid-cols-3">
                  {project.considerations.map((x) => (
                    <div key={x.title} className="border-t border-fg pt-5">
                      <p className="text-[15px] font-medium">{x.title}</p>
                      <p className="mt-2 text-[14px] leading-relaxed text-muted">{x.body}</p>
                    </div>
                  ))}
                </div>
              </Section>

              {/* 5. Process */}
              <Section id="process" n="05" title="Process">
                <ol className="grid gap-4 md:grid-cols-3">
                  {project.process.map((s) => (
                    <li key={s.title} className="rounded-2xl border border-line p-6">
                      <span className="text-[11px] font-medium tracking-[0.24em] text-accent">{s.phase}</span>
                      <p className="mt-3 font-display text-[24px] leading-tight">{s.title}</p>
                      <p className="mt-3 text-[14px] leading-relaxed text-muted">{s.body}</p>
                    </li>
                  ))}
                </ol>
              </Section>

              {/* 6. Final design + live preview */}
              <Section id="final" n="06" title="Final Design & Live Preview">
                <p className="mb-6 text-[14px] text-muted">{project.finalDesign.caption}</p>

                {(() => {
                  const rawScreens = project.finalDesign.screens
                  const hasTypedScreens = rawScreens.some((s) => typeof s === 'object' && s.type)

                  if (hasTypedScreens) {
                    const webScreens = rawScreens.filter(
                      (s): s is { src: string; label: string; type?: 'web' | 'mobile' } =>
                        typeof s === 'object' && s.type === 'web',
                    )
                    const mobileScreens = rawScreens.filter(
                      (s): s is { src: string; label: string; type?: 'web' | 'mobile' } =>
                        typeof s === 'object' && s.type === 'mobile',
                    )

                    return (
                      <div className="space-y-10">
                        {webScreens.length > 0 && (
                          <div>
                            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
                              Web Platform Screens
                            </p>
                            <div className="grid gap-6 md:grid-cols-2">
                              {webScreens.map((screen, i) => (
                                <figure key={screen.src + i} className="space-y-2.5">
                                  <div className="overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.16)] ring-1 ring-black/10 transition-transform duration-300 hover:-translate-y-1">
                                    <ProjectPreview
                                      title={screen.label}
                                      color={project.color}
                                      image={screen.src}
                                      variant={i}
                                    />
                                  </div>
                                  <figcaption className="text-center text-[12px] text-muted">
                                    {screen.label}
                                  </figcaption>
                                </figure>
                              ))}
                            </div>
                          </div>
                        )}

                        {mobileScreens.length > 0 && (
                          <div>
                            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
                              Mobile App Screens
                            </p>
                            <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
                              {mobileScreens.map((screen, i) => (
                                <figure key={screen.src + i} className="space-y-2.5">
                                  <div className="overflow-hidden rounded-[28px] border-[5px] border-[#18181B] bg-[#18181B] shadow-[0_22px_50px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:-translate-y-1.5">
                                    <div className="max-w-[215px] my-2 h-1 w-12 rounded-full bg-white/20" />
                                    <img
                                      src={screen.src}
                                      alt={screen.label}
                                      className="aspect-[9/16] w-full rounded-[22px] object-cover"
                                    />
                                  </div>
                                  <figcaption className="text-center text-[12px] text-muted">
                                    {screen.label}
                                  </figcaption>
                                </figure>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  }

                  const stringScreens = rawScreens.map((s) => (typeof s === 'string' ? s : s.src))

                  if (isMobileApp) {
                    return (
                      <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
                        {(stringScreens.length ? stringScreens : [undefined, undefined, undefined, undefined]).map(
                          (src, i) => (
                            <div
                              key={i}
                              className="overflow-hidden rounded-[28px] border-[5px] border-[#18181B] bg-[#18181B] shadow-[0_22px_50px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:-translate-y-1.5"
                            >
                              <div className="mx-auto my-2 h-1 w-12 rounded-full bg-white/20" />
                              {src ? (
                                <img
                                  src={src}
                                  alt={`${project.title} screen ${i + 1}`}
                                  className="aspect-[9/19] w-full rounded-[22px] object-cover"
                                />
                              ) : (
                                <ProjectPreview title={project.title} color={project.color} kind="phone" variant={i} />
                              )}
                            </div>
                          ),
                        )}
                      </div>
                    )
                  }

                  return (
                    <div className="grid gap-6 md:grid-cols-2">
                      {(stringScreens.length ? stringScreens : [undefined, undefined, undefined, undefined]).map(
                        (src, i) => (
                          <div
                            key={i}
                            className="overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.16)] ring-1 ring-black/10 transition-transform duration-300 hover:-translate-y-1"
                          >
                            <ProjectPreview title={project.title} color={project.color} image={src} variant={i} />
                          </div>
                        ),
                      )}
                    </div>
                  )
                })()}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {project.finalDesign.liveUrl && (
                    <a
                      href={project.finalDesign.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="Visit ↗"
                      className="rounded-full bg-fg px-7 py-3.5 text-[13px] font-medium tracking-wide text-bg shadow-md transition-transform duration-300 hover:scale-[1.02]"
                    >
                      View Live Project ↗
                    </a>
                  )}
                  {project.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="Visit ↗"
                      className="rounded-full border border-line px-5 py-3 text-[13px] tracking-wide transition-colors hover:border-fg"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>

                {project.stack && (
                  <div className="mt-12">
                    <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.26em] text-muted">Technology stack</p>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[520px] border-collapse text-left text-[13.5px]">
                        <tbody>
                          {project.stack.map((row) => (
                            <tr key={row.category} className="border-t border-line">
                              <td className="w-[28%] py-3 pr-4 text-muted">{row.category}</td>
                              <td className="w-[34%] py-3 pr-4 font-medium">{row.tech}</td>
                              <td className="py-3 text-muted">{row.purpose}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </Section>

              {/* 7. Outcome + device mockups / walkthrough video */}
              <Section id="outcome" n="07" title="Outcome & Mockup View">
                <p className="max-w-[680px] text-[17px] leading-relaxed">{project.outcome.summary}</p>
                <div className="mt-8 grid grid-cols-3 border-y border-line">
                  {project.outcome.metrics.map((m, i) => (
                    <div key={m.label} className={`px-2 py-7 md:px-6 ${i > 0 ? 'border-l border-line' : ''}`}>
                      <p className="font-display text-[clamp(1.8rem,3.4vw,3rem)] leading-none text-accent">{m.value}</p>
                      <p className="mt-3 text-[12.5px] text-muted">{m.label}</p>
                    </div>
                  ))}
                </div>

                {/* Keywords */}
                <ul className="mt-10 flex flex-wrap gap-2">
                  {project.keywords.map((k) => (
                    <li key={k} className="rounded-full border border-line px-3.5 py-1.5 text-[11.5px] tracking-wide text-muted">
                      {k}
                    </li>
                  ))}
                </ul>

                {/* Device & Hardware showcase */}
                <div
                  className="mt-10 rounded-3xl p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] md:p-12"
                  style={{ backgroundColor: project.color }}
                >
                  {project.outcome.hardwareCard ? (
                    <div
                      className={
                        mockupSrc
                          ? 'grid items-center gap-10 lg:grid-cols-[auto_1fr]'
                          : 'flex flex-col items-center justify-center py-2'
                      }
                    >
                      <div className="flex flex-col items-center">
                        <p className="mb-4 text-[10.5px] font-medium uppercase tracking-[0.24em] text-white/65">
                          Physical NFC + QR Card · Click to Flip
                        </p>
                        <HardwareCardShowcase
                          avatarUrl={project.outcome.cardAvatar}
                          qrImageUrl={project.outcome.qrImage}
                        />
                      </div>

                      {mockupSrc && (
                        <div className="flex flex-col items-center">
                          <p className="mb-4 text-[10.5px] font-medium uppercase tracking-[0.24em] text-white/65">
                            Tap-to-Profile Digital Experience
                          </p>
                          <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[38px] border-[6px] border-[#18181B] bg-[#18181B] shadow-[0_32px_80px_rgba(0,0,0,0.5)]">
                            <div className="mx-auto my-2.5 h-1.5 w-14 rounded-full bg-white/20" />
                            {isVideoMockup ? (
                              <video
                                key={mockupSrc}
                                src={mockupSrc}
                                autoPlay
                                loop
                                muted
                                playsInline
                                controls
                                preload="metadata"
                                className="block aspect-[9/19] w-full rounded-[30px] bg-black object-cover"
                              />
                            ) : (
                              <img
                                src={mockupSrc}
                                alt={`${project.title} digital profile`}
                                className="block aspect-[9/19] w-full rounded-[30px] object-cover"
                              />
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : mockupSrc ? (
                    isMobileApp ? (
                      <div className="mx-auto w-full max-w-[310px] overflow-hidden rounded-[38px] border-[6px] border-[#18181B] bg-[#18181B] shadow-[0_32px_80px_rgba(0,0,0,0.5)]">
                        <div className="mx-auto my-2.5 h-1.5 w-14 rounded-full bg-white/20" />
                        {isVideoMockup ? (
                          <video
                            key={mockupSrc}
                            src={mockupSrc}
                            autoPlay
                            loop
                            muted
                            playsInline
                            controls
                            preload="metadata"
                            className="block aspect-[9/19] w-full rounded-[30px] bg-black object-cover"
                          />
                        ) : (
                          <img
                            src={mockupSrc}
                            alt={`${project.title} mobile mockup`}
                            className="block aspect-[9/19] w-full rounded-[30px] object-cover"
                          />
                        )}
                      </div>
                    ) : (
                      <div className="mx-auto w-full max-w-[840px] overflow-hidden rounded-2xl border border-white/15 bg-[#FAF8F5] shadow-[0_32px_80px_rgba(0,0,0,0.45)]">
                        <div className="flex items-center justify-between border-b border-black/10 bg-[#F3EFEA] px-4 py-2.5">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                          </div>
                          {displayDomain && (
                            <span className="rounded-md bg-black/5 px-3 py-0.5 text-[11px] font-medium tracking-wide text-[#18181B]/65">
                              {displayDomain}
                            </span>
                          )}
                          <span className="w-10" aria-hidden />
                        </div>

                        {isVideoMockup ? (
                          <video
                            key={mockupSrc}
                            src={mockupSrc}
                            autoPlay
                            loop
                            muted
                            playsInline
                            controls
                            preload="metadata"
                            className="block w-full bg-black object-cover"
                          />
                        ) : (
                          <img
                            src={mockupSrc}
                            alt={`${project.title} mockup`}
                            className="block w-full"
                          />
                        )}
                      </div>
                    )
                  ) : (
                    <div className="relative mx-auto max-w-[760px]">
                      <ProjectPreview title={project.title} color={project.color} variant={0} />
                      <div className="absolute -bottom-8 -right-2 w-[28%] min-w-[110px] md:-right-8">
                        <ProjectPreview title={project.title} color={project.color} kind="phone" variant={2} />
                      </div>
                    </div>
                  )}
                </div>

              </Section>
            </div>
          </div>

          {/* ---------- Footer: previous / next + back ---------- */}
          <footer className="mt-10 border-t border-line pt-12">
            <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.28em] text-muted">Explore Other Projects</p>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                { label: '← Previous', p: prev },
                { label: 'Next →', p: next },
              ].map(({ label, p }) => (
                <button
                  key={label}
                  onClick={() => onSwitch(p.slug)}
                  data-cursor="OPEN"
                  className="group flex items-center justify-between rounded-2xl p-6 text-left text-[#FAF8F5] shadow-[0_14px_34px_rgba(0,0,0,0.16)] transition-transform duration-300 hover:scale-[1.015]"
                  style={{ backgroundColor: p.color }}
                >
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.24em] text-white/70">{label}</span>
                    <span className="mt-2 block font-display text-[28px] leading-tight">{p.title}</span>
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-white/70">{categoryLabel[p.category]}</span>
                </button>
              ))}
            </div>
            <div className="mt-12 flex justify-center">
              <button
                onClick={onClose}
                data-cursor="BACK"
                className="rounded-full border border-fg px-8 py-3.5 text-[13px] font-medium tracking-wide transition-colors hover:bg-fg hover:text-bg"
              >
                Back to Home
              </button>
            </div>
          </footer>
        </div>
      </motion.div>
    </motion.div>
  )
}

// A numbered section with a hairline above it
function Section({ id, n, title, children }: { id: string; n: string; title: string; children: ReactNode }) {
  return (
    <section id={`cs-${id}`} className="scroll-mt-24 border-t border-line py-14 first:border-t-0 first:pt-0">
      <p className="text-[11px] font-medium tracking-[0.28em] text-accent">{n}</p>
      <h2 className="mb-8 mt-3 font-display text-[clamp(1.8rem,3vw,2.5rem)] font-medium leading-tight">{title}</h2>
      {children}
    </section>
  )
}

// Interactive 3D flipping hardware card for Mazacard
function HardwareCardShowcase({
  avatarUrl,
  qrImageUrl,
}: {
  avatarUrl?: string
  qrImageUrl?: string
}) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className="flex flex-col items-center">
      <div
        className="group relative h-[430px] w-[272px] cursor-pointer select-none sm:h-[460px] sm:w-[290px]"
        style={{ perspective: '1400px' }}
        onClick={() => setFlipped((f) => !f)}
        role="button"
        tabIndex={0}
        aria-label={flipped ? 'Show front of Mazacard' : 'Flip Mazacard to view back'}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setFlipped((f) => !f)
          }
        }}
      >
        <motion.div
          className="relative h-full w-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          whileHover={{ rotateX: 3, rotateY: flipped ? 174 : 6, scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        >
          {/* FRONT SIDE (Branded NFC Face) */}
          <div
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[20px] bg-[#F7F8FA] text-[#111827] shadow-[0_30px_70px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.9)] ring-1 ring-black/10"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 48%, rgba(15,23,42,0.04) 100%)',
              }}
            />

            <div className="flex items-center justify-end px-5 pt-4">
              <span className="text-[9.5px] font-medium uppercase tracking-[0.22em] text-slate-400">
                NFC Enabled
              </span>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center px-6">
              <svg viewBox="0 0 120 96" className="h-20 w-24" fill="none">
                <defs>
                  <linearGradient id="mazaGrad" x1="12" y1="24" x2="88" y2="82" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#1B1F7A" />
                    <stop offset="55%" stopColor="#0E6BA8" />
                    <stop offset="100%" stopColor="#00A896" />
                  </linearGradient>
                </defs>
                <path
                  d="M16 78V34C16 29.5 21.3 27.2 24.6 30.3L48 52.5L71.4 30.3C74.7 27.2 80 29.5 80 34V78H66V51.5L48 68.5L30 51.5V78H16Z"
                  fill="url(#mazaGrad)"
                />
                <path d="M84 22C91.5 23.5 97.5 29.5 99 37" stroke="#00A896" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M86 13C98.5 15 108 24.5 110 37" stroke="#1B1F7A" strokeWidth="4.5" strokeLinecap="round" />
              </svg>

              <div className="mt-1 text-[23px] font-bold tracking-tight">
                <span className="text-[#1B1F7A]">Maza</span>{' '}
                <span className="font-semibold text-[#0E7490]">Card</span>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between bg-[#0B1021] px-6 py-5 text-white">
              <div className="leading-snug">
                <p className="font-serif text-[19px] font-semibold tracking-wide text-white">Dhanashree</p>
                <p className="font-serif text-[19px] font-semibold tracking-wide text-white">Naik</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
                <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none">
                  <path
                    d="M10 48V22C10 19.5 13 18.2 14.8 19.9L28 32.5L41.2 19.9C43 18.2 46 19.5 46 22V48H38V32.5L28 42L18 32.5V48H10Z"
                    fill="#1B1F7A"
                  />
                  <path d="M47 14C51.5 15 55 18.5 56 23" stroke="#00A896" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* BACK SIDE (Profile & QR Face) */}
          <div
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[20px] bg-[#F7F8FA] p-6 text-[#111827] shadow-[0_30px_70px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.9)] ring-1 ring-black/10"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  'linear-gradient(225deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 50%, rgba(15,23,42,0.04) 100%)',
              }}
            />

            <div className="relative z-10 mt-4 flex flex-col items-center">
              <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-slate-200/80 bg-slate-200 shadow-inner">
                {avatarUrl && (
                  <img src={avatarUrl} alt="Dhanashree Naik" className="h-full w-full object-cover" />
                )}
              </div>

              <div className="mt-6 text-center font-serif text-[#141726]">
                <h3 className="text-[22px] font-bold tracking-tight">Dhanashree Naik</h3>
                <p className="mt-2.5 text-[16px] font-bold text-[#1E2235]">Product</p>
                <p className="mt-2 text-[14.5px] font-semibold text-[#262B40]">Abstract Artist</p>
                <p className="mt-1.5 text-[14.5px] font-semibold text-[#262B40]">Poet</p>
              </div>
            </div>

            <div className="relative z-10 flex items-end justify-between pt-2">
              <span className="text-[10px] font-medium tracking-wider text-slate-400">mazacard.com</span>
              <div className="rounded-lg bg-white p-1.5 shadow-sm ring-1 ring-black/5">
                {qrImageUrl ? (
                  <img src={qrImageUrl} alt="Mazacard QR Code" className="h-16 w-16 object-contain" />
                ) : (
                  <svg viewBox="0 0 36 36" className="h-16 w-16 text-[#111827]" fill="currentColor">
                    <path d="M2 2h10v10H2V2zm2 2v6h6V4H4zm2 2h2v2H6V6z" />
                    <path d="M24 2h10v10H24V2zm2 2v6h6V4h-6zm2 2h2v2h-2V6z" />
                    <path d="M2 24h10v10H2V24zm2 2v6h6v-6H4zm2 2h2v2H6v-2z" />
                    <path d="M14 2h2v4h-2V2zm4 2h4v2h-4V4zm-4 6h4v2h-4v-2zm6 0h2v4h-2v-4zM2 14h4v2H2v-2zm6 0h4v4H8v-4zm6 2h4v2h-4v-2zm6 0h2v4h-2v-4zm4-2h4v2h-4v-2zm6 0h2v6h-2v-6zM14 20h4v4h-4v-4zm6 2h2v4h-2v-4zm4 0h4v2h-4v-2zm-10 6h2v6h-2v-6zm4 2h4v4h-4v-4zm6-2h4v4h-4v-4zm6 2h2v4h-2v-4z" />
                  </svg>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-[12px] font-medium tracking-wide text-white backdrop-blur-sm transition hover:bg-white/20"
      >
        <span>↻</span>
        <span>{flipped ? 'Flip to Front (NFC Side)' : 'Flip to Back (QR & Profile)'}</span>
      </button>
    </div>
  )
}
