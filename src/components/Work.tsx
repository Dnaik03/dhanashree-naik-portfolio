// ============================================================
//  Work.tsx — "02 / WORK DELIVERED"
//  4 crates → (crates 1–3) sticky stacking case-study cards
//           → (crate 4)    Visual & Brand Design horizontal showcase
//  then a centered Behance button (for design) or GitHub button (for projects).
// ============================================================
import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { projects, type CategoryId, type CrateId } from '../data/projectsData'
import { BEHANCE_PROFILE_URL } from '../data/designShowcaseData'
import { githubCta } from '../data/contactData'
import CrateSelector from './CrateSelector'
import ProjectCard from './ProjectCard'
import DesignShowcase from './DesignShowcase'
import Magnetic from './Magnetic'
import { GitHubIcon, ArrowIcon, BehanceIcon} from './Icons'

function ProjectDeck({ category, onOpen }: { category: CategoryId; onOpen: (slug: string) => void }) {
  const list = projects.filter((p) => p.category === category)
  const ref = useRef<HTMLDivElement>(null)
  // 0 → 1 while the deck scrolls through the screen
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <div ref={ref} className="pb-16">
      {list.map((p, i) => (
        <ProjectCard key={p.slug} project={p} index={i} total={list.length} progress={scrollYProgress} onOpen={onOpen} />
      ))}
    </div>
  )
}

export default function Work({ onOpen }: { onOpen: (slug: string) => void }) {
  const [crate, setCrate] = useState<CrateId>('freelance')
  const isDesignCrate = crate === 'design'

  return (
    <section id="work" className="relative scroll-mt-16 px-4 pb-20 pt-20 sm:px-6 md:px-16 md:pb-28 md:pt-40">
      <div className="mx-auto max-w-[1240px]">
        <p className="text-[12px] font-medium tracking-[0.28em] text-muted">02 / WORK DELIVERED</p>
        <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-medium leading-[1.05] tracking-[-0.01em]">
          Work that makes an <em className="italic text-accent">impact</em>.
        </h2>
        <p className="mt-4 text-[15px] text-muted">Select an archive crate to explore projects.</p>

        <CrateSelector active={crate} onChange={setCrate} />
      </div>

      {/* Below the crates: case-study cards, or the design showcase */}
      <div className="mt-10 md:mt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={crate}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {isDesignCrate ? <DesignShowcase /> : <ProjectDeck category={crate} onOpen={onOpen} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom CTA: Behance for Visual & Brand Design, GitHub for project crates */}
      <div className="mt-10 flex justify-center">
        <Magnetic>
          {isDesignCrate ? (
            <a
              href={BEHANCE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="BEHANCE ↗"
              className="inline-flex items-center gap-3 rounded-full border border-fg px-8 py-4 text-[14px] font-medium tracking-wide transition-colors duration-300 hover:bg-fg hover:text-bg"
              style={{ boxShadow: 'var(--nav-active-shadow)' }}
            >
              <BehanceIcon />
              Explore Design Work on Behance
              <ArrowIcon />
            </a>
          ) : (
            <a
              href={githubCta.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="GITHUB ↗"
              className="inline-flex items-center gap-3 rounded-full border border-fg px-8 py-4 text-[14px] font-medium tracking-wide transition-colors duration-300 hover:bg-fg hover:text-bg"
              style={{ boxShadow: 'var(--nav-active-shadow)' }}
            >
              <GitHubIcon />
              {githubCta.label}
              <ArrowIcon />
            </a>
          )}
        </Magnetic>
      </div>
    </section>
  )
}