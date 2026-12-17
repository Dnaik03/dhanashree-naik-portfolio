// ============================================================
//  About.tsx — "01 / ABOUT ME"
//  1. Sticky jigsaw puzzle portrait paced across the About section scroll
//  2. Scroll-scrubbed bio
//  3. Golden live-counted stats grid (Projects, Skills, Certifications, Designs)
//  4. Compact location + "Worked with" logo strip + CapabilityRibbon
// ============================================================
import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { content } from '../data/content'
import { projects } from '../data/projectsData'
import { skillCards } from '../data/skillsData'
import { certifications } from '../data/certificationsData'
import { designItems } from '../data/designShowcaseData'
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
  const opacity = useTransform(progress, range, [0.22, 1])
  return (
    <motion.span style={{ opacity }} className={`mr-[0.27em] inline-block ${highlight ? 'text-accent' : ''}`}>
      {children}
    </motion.span>
  )
}

export default function About() {
  const { about } = content
  const sectionRef = useRef<HTMLElement>(null)
  const paragraphRef = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: paragraphRef, offset: ['start 0.85', 'end 0.5'] })
  const words = about.paragraph.split(' ')

  // Live automatic counts from your data files
  const totalProjects = String(projects.length).padStart(2, '0')
  const totalSkills = String(
    new Set(skillCards.flatMap((c) => c.capabilities.slice(0, 3))).size
  ).padStart(2, '0')
  const totalCertifications = String(certifications.length).padStart(2, '0')
  const totalDesigns = String(designItems.length).padStart(2, '0')

  const stats = [
    { big: totalProjects, label: 'Projects' },
    { big: totalSkills, label: 'Skills' },
    { big: totalCertifications, label: 'Certifications' },
    { big: totalDesigns, label: 'Designs & Mockups' },
  ]

  return (
    <section ref={sectionRef} id="about" className="relative scroll-mt-16 pt-20 md:pt-40">
      <div className="mx-auto grid w-full min-w-0 max-w-[1240px] gap-10 px-4 sm:px-6 md:px-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="mx-auto w-full min-w-0 max-w-[290px] sm:max-w-[330px] lg:sticky lg:top-28 lg:mx-0 lg:max-w-none lg:self-start">
          <PuzzlePortrait sectionRef={sectionRef} />
        </div>

        <div className="min-w-0">
          <p className="text-[12px] font-medium tracking-[0.28em] text-muted">{about.eyebrow}</p>

          <h2 className="mt-8 font-display text-[clamp(2.2rem,4.8vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.012em]">
            I turn <em className="italic text-accent">messy requirements</em> into products people can actually use.
          </h2>
          <ul className="mt-7 flex flex-wrap gap-2">
            {about.roles.map((r) => (
              <li key={r} className="rounded-full border border-line px-3.5 py-1.5 text-[11.5px] tracking-wide text-muted">
                {r}
              </li>
            ))}
          </ul>

          {/* Scroll-scrubbed paragraph */}
          <p
            ref={paragraphRef}
            className="mt-14 font-display text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium leading-[1.28] tracking-[-0.005em]"
          >
            {words.map((word, i) => {
              const start = (i / words.length) * 0.8
              return (
                <Word key={i} progress={scrollYProgress} range={[start, start + 0.2]} highlight={i < about.highlightWords}>
                  {word}
                </Word>
              )
            })}
          </p>

          {/* Golden hairline stats grid */}
          <div className="mt-16 grid grid-cols-2 border-y border-line md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`px-2 py-8 md:px-6 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i > 0 ? 'md:border-l md:border-line' : ''} ${i >= 2 ? 'border-t border-line md:border-t-0' : ''}`}
              >
                <p className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-none text-accent">{s.big}</p>
                <p className="mt-3 text-[13px] font-medium tracking-wide">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Location + tightened gap before WORKED WITH */}
          <p className="mt-6 flex items-center gap-2.5 text-[14px] text-muted">
            <svg width="14" height="18" viewBox="0 0 14 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M7 17s6-5.2 6-10A6 6 0 0 0 1 7c0 4.8 6 10 6 10Z" />
              <circle cx="7" cy="7" r="2.2" />
            </svg>
            {about.location}
          </p>
          <div className="-mt-6">
            <CompanyStrip />
          </div>
        </div>
      </div>

      <CapabilityRibbon />
    </section>
  )
}