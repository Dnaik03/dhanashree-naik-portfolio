// ============================================================
//  Work.tsx — "02 / WORK DELIVERED"
//  Order: 1) Personal Flagship  2) Freelance  3) Internships  4) Visual & Brand Design
//  - Crates 1–3: sticky stacking case-study cards
//  - Crate 4:    Visual & Brand Design horizontal showcase
//  - Contextual next-crate prompt + centered Behance / GitHub CTA
// ============================================================
import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { projects, type CategoryId, type CrateId } from '../data/projectsData'
import { BEHANCE_PROFILE_URL } from '../data/designShowcaseData'
import { githubCta } from '../data/contactData'
import CrateSelector from './CrateSelector'
import ProjectCard from './ProjectCard'
import DesignShowcase from './DesignShowcase'
import Magnetic from './Magnetic'
import { GitHubIcon, ArrowIcon, BehanceIcon } from './Icons'

const CRATE_ORDER: readonly CrateId[] = ['personal', 'freelance', 'internship', 'design']

const CRATE_META: Record<
  CrateId,
  {
    label: string
    summary: string
    nextLabel?: string
    nextCrate?: CrateId
  }
> = {
  personal: {
    label: 'Flagship Personal Build',
    summary: 'End-to-end shipped product with full architecture, UX, and documentation.',
    nextLabel: 'Next: Freelance Client Delivery',
    nextCrate: 'freelance',
  },
  freelance: {
    label: 'Freelance Delivery',
    summary: 'Paid client engagements covering discovery, scope, UI/UX, and production handover.',
    nextLabel: 'Next: Internship Case Studies',
    nextCrate: 'internship',
  },
  internship: {
    label: 'Internship Case Studies',
    summary: 'Selected product & UX breakdowns—start with the top highlights or browse the full archive.',
    nextLabel: 'Next: Visual & Brand Design',
    nextCrate: 'design',
  },
  design: {
    label: 'Visual & Brand Design',
    summary: 'Identity systems, editorial mockups, and campaign visuals curated from Behance.',
  },
}

interface ProjectDeckProps {
  category: CategoryId
  onOpen: (slug: string) => void
}

function ProjectDeck({ category, onOpen }: ProjectDeckProps) {
  const list = useMemo(() => projects.filter((p) => p.category === category), [category])
  const deckRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: deckRef, offset: ['start start', 'end end'] })

  if (list.length === 0) {
    return (
      <div className="mx-auto max-w-[1240px] rounded-2xl border border-fg/15 bg-bg/60 p-8 text-center text-muted">
        Case studies for this crate are being prepared.
      </div>
    )
  }

  return (
    <div ref={deckRef} className="relative pb-10" aria-label={`${category} case studies`}>
      {list.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          index={index}
          total={list.length}
          progress={scrollYProgress}
          onOpen={onOpen}
        />
      ))}
    </div>
  )
}

interface WorkProps {
  onOpen: (slug: string) => void
}

export default function Work({ onOpen }: WorkProps) {
  const [crate, setCrate] = useState<CrateId>('personal')
  const [hasInteracted, setHasInteracted] = useState(false)
  const showcaseRef = useRef<HTMLDivElement>(null)

  const isDesignCrate = crate === 'design'
  const activeMeta = CRATE_META[crate]

  const crateCounts = useMemo<Record<CrateId, number>>(
    () => ({
      personal: projects.filter((p) => p.category === 'personal').length,
      freelance: projects.filter((p) => p.category === 'freelance').length,
      internship: projects.filter((p) => p.category === 'internship').length,
      design: 0,
    }),
    [],
  )

  const handleSelectCrate = (next: CrateId) => {
    setHasInteracted(true)
    setCrate(next)
  }

  useEffect(() => {
    if (!hasInteracted || !showcaseRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = showcaseRef.current.getBoundingClientRect().top + window.scrollY - 96
    window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }, [crate, hasInteracted])

  const externalCta = isDesignCrate
    ? {
      href: BEHANCE_PROFILE_URL,
      cursor: 'BEHANCE ↗',
      label: 'Explore Design Work on Behance',
      icon: <BehanceIcon />,
    }
    : {
      href: githubCta.url,
      cursor: 'GITHUB ↗',
      label: githubCta.label,
      icon: <GitHubIcon />,
    }

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      itemScope
      itemType="https://schema.org/CollectionPage"
      className="relative scroll-mt-16 px-4 pb-24 pt-20 sm:px-6 md:px-16 md:pb-32 md:pt-40"
    >
      <div className="mx-auto max-w-[1240px]">
        <p className="text-[12px] font-medium tracking-[0.28em] text-muted">02 / WORK DELIVERED</p>
        <h2
          id="work-heading"
          itemProp="name"
          className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-medium leading-[1.05] tracking-[-0.01em]"
        >
          Work that makes an <em className="italic text-accent">impact</em>.
        </h2>
        <p itemProp="description" className="mt-4 max-w-2xl text-[15px] text-muted">
          Start with the flagship build, then explore client delivery, internship case studies, and brand craft.
        </p>

        <CrateSelector
          active={crate}
          order={CRATE_ORDER}
          counts={crateCounts}
          onChange={handleSelectCrate}
        />

        {/* Active crate context bar for quick recruiter scanning */}
        <div
          aria-live="polite"
          className="mt-6 flex flex-col gap-3 border-y border-fg/10 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
              {activeMeta.label}
            </span>
            <p className="mt-1 text-[14px] text-fg/85">{activeMeta.summary}</p>
          </div>

          {activeMeta.nextCrate && activeMeta.nextLabel && (
            <button
              type="button"
              onClick={() => handleSelectCrate(activeMeta.nextCrate!)}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-fg/20 px-4 py-2 text-[12px] font-medium tracking-wide text-fg transition-colors hover:border-fg hover:bg-fg hover:text-bg sm:self-center"
            >
              {activeMeta.nextLabel}
              <ArrowIcon />
            </button>
          )}
        </div>
      </div>

      {/* Below the crates: sticky case-study deck or horizontal design showcase */}
      <div ref={showcaseRef} className="mt-10 md:mt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={crate}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {isDesignCrate ? (
              <DesignShowcase />
            ) : (
              <ProjectDeck category={crate as CategoryId} onOpen={onOpen} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom CTA: Behance for Visual & Brand Design, GitHub for project crates */}
      <div className="mt-10 flex justify-center">
        <Magnetic>
          <a
            href={externalCta.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor={externalCta.cursor}
            className="inline-flex items-center gap-3 rounded-full border border-fg px-8 py-4 text-[14px] font-medium tracking-wide transition-colors duration-300 hover:bg-fg hover:text-bg"
            style={{ boxShadow: 'var(--nav-active-shadow)' }}
          >
            {externalCta.icon}
            {externalCta.label}
            <ArrowIcon />
          </a>
        </Magnetic>
      </div>
    </section>
  )
}