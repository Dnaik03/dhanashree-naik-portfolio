// ============================================================
//  About.tsx — "01 / ABOUT ME"
//  1. Sticky jigsaw puzzle portrait paced across the About section scroll
//  2. Fast, high-contrast scroll-scrubbed bio
//  3. Golden live-counted stats grid (Projects, Skills, Certifications, Screens)
//  4. Compact location + "Worked with" logo strip + CapabilityRibbon
// ============================================================
import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { content } from '../data/content'
import { projects } from '../data/projectsData'
import { skillCards } from '../data/skillsData'
import { certifications } from '../data/certificationsData'
import CompanyStrip from './CompanyStrip'
import PuzzlePortrait from './PuzzlePortrait'
import CapabilityRibbon from './CapabilityRibbon'

function Word({
  children,
  progress,
  range,
  highlight,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
  highlight: boolean
}) {
  const opacity = useTransform(
    progress,
    range,
    highlight ? [1, 1] : [0.38, 1]
  )
  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.26em] inline-block ${highlight ? 'font-semibold text-accent' : ''}`}
    >
      {children}
    </motion.span>
  )
}

export default function About() {
  const { about } = content
  const sectionRef = useRef<HTMLElement>(null)
  const paragraphRef = useRef<HTMLParagraphElement>(null)

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.92', 'end 0.65'],
  })

  const words = about.paragraph.split(' ')

  // Live automatic counts from your data files
  const totalProjects = String(projects.length).padStart(2, '0')
  const totalSkills = String(
    new Set(skillCards.flatMap((c) => c.capabilities.slice(0, 3))).size
  ).padStart(2, '0')
  const totalCertifications = String(certifications.length).padStart(2, '0')

  const stats = [
    { big: totalProjects, label: 'Projects' },
    { big: totalSkills, label: 'Skills' },
    { big: totalCertifications, label: 'Certifications' },
    { big: '40+', label: 'Screens Shipped' },
  ]

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-16 pt-20 md:pt-28"
    >
      <div className="mx-auto grid w-full min-w-0 max-w-[1240px] gap-10 px-4 sm:px-6 md:px-12 lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-14">
        <div className="mx-auto w-full min-w-0 max-w-[290px] sm:max-w-[330px] lg:sticky lg:top-24 lg:mx-0 lg:max-w-none">
          <PuzzlePortrait sectionRef={sectionRef} />
        </div>

        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-[0.28em] text-muted">
            {about.eyebrow}
          </p>

          <h2
            id="about-heading"
            className="mt-4 font-display text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.06] tracking-[-0.015em]"
          >
            I turn <em className="italic text-accent">messy requirements</em> into products people can actually use.
          </h2>

          {/* Trimmed, high-signal role pills */}
          <ul aria-label="Core roles" className="mt-5 flex flex-wrap gap-2">
            {about.roles.map((r) => (
              <li
                key={r}
                className="rounded-full border border-line px-3.5 py-1 text-[11.5px] font-medium tracking-wide text-muted"
              >
                {r}
              </li>
            ))}
          </ul>

          {/* Crisp, readable scroll-scrubbed paragraph */}
          <p
            ref={paragraphRef}
            className="mt-7 max-w-[60ch] text-[1.05rem] leading-[1.6] text-ink md:text-[1.15rem]"
          >
            {words.map((word, i) => {
              const start = (i / words.length) * 0.7
              return (
                <Word
                  key={i}
                  progress={scrollYProgress}
                  range={[start, start + 0.25]}
                  highlight={i < about.highlightWords}
                >
                  {word}
                </Word>
              )
            })}
          </p>

          {/* Compact personal hook */}
          {'personalNote' in about && about.personalNote && (
            <p className="mt-3 max-w-[60ch] text-[0.95rem] leading-[1.55] text-muted">
              {about.personalNote}
            </p>
          )}

          {/* Golden hairline stats grid */}
          <dl
            aria-label="Portfolio highlights"
            className="mt-8 grid grid-cols-2 border-y border-line md:grid-cols-4"
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`px-2 py-5 md:px-5 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i > 0 ? 'md:border-l md:border-line' : ''
                  } ${i >= 2 ? 'border-t border-line md:border-t-0' : ''}`}
              >
                <dd className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-none text-accent">
                  {s.big}
                </dd>
                <dt className="mt-2 text-[12.5px] font-medium tracking-wide text-ink">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>

          {/* Location + Worked With strip */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-2 text-[13.5px] text-muted">
              <svg
                width="13"
                height="16"
                viewBox="0 0 14 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M7 17s6-5.2 6-10A6 6 0 0 0 1 7c0 4.8 6 10 6 10Z" />
                <circle cx="7" cy="7" r="2.2" />
              </svg>
              {about.location}
            </p>
          </div>
          <div className="-mt-4">
            <CompanyStrip />
          </div>
        </div>
      </div>

      <CapabilityRibbon />
    </section>
  )
}