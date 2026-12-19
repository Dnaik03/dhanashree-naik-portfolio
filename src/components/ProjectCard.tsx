// ============================================================
//  ProjectCard.tsx — one card in the sticky stacking deck
//  Supports single web preview OR dual staggered mobile screens,
//  plus an automatic "Live Website ↗" button and video demo badge.
// ============================================================
import { motion, useTransform, type MotionValue } from 'framer-motion'
import { categoryLabel, type Project } from '../data/projectsData'
import ProjectPreview from './ProjectPreview'

interface Props {
  project: Project
  index: number
  total: number
  progress: MotionValue<number>
  onOpen: (slug: string) => void
}

export default function ProjectCard({ project, index, total, progress, onOpen }: Props) {
  const buried = total - 1 - index
  const scale = useTransform(progress, [index / total, 1], [1, 1 - buried * 0.04])
  const dim = useTransform(progress, [index / total, 1], [0, buried * 0.14])

  const hasDualMobile = Boolean(project.mobileImages && project.mobileImages.length > 0)
  const hasVideo = Boolean(project.outcome.mockup && project.outcome.mockup.toLowerCase().endsWith('.mp4'))
  const liveUrl = project.liveUrl

  return (
    <div className="sticky mb-6 md:mb-12" style={{ top: 110 + index * 20 }}>
      <motion.article
        className="relative mx-auto w-full max-w-[1040px] overflow-hidden rounded-xl p-4 text-[#FAF8F5] shadow-[0_24px_60px_rgba(0,0,0,0.28)] sm:rounded-2xl sm:p-5 md:p-10"
        style={{ backgroundColor: project.color, scale, transformOrigin: 'top center' }}
      >
        {/* Top metadata bar */}
        <div className="flex items-center justify-between gap-2 border-b border-white/20 pb-2.5 text-[9.5px] font-medium uppercase tracking-[0.16em] text-white/75 md:pb-4 md:text-[11px] md:tracking-[0.22em]">
          <span>{project.year}</span>
          <span className="flex items-center gap-2 truncate text-right">
            {hasVideo && (
              <span className="hidden rounded-full bg-white/15 px-2 py-0.5 text-[9px] tracking-[0.14em] text-white sm:inline-block">
                ▶ Video Walkthrough
              </span>
            )}
            <span>
              {project.company} / {categoryLabel[project.category]}
            </span>
          </span>
        </div>

        <div className="mt-4 grid items-center gap-5 md:mt-8 md:grid-cols-[55fr_45fr] md:gap-10">
          {/* Left: text (55%) */}
          <div className="min-w-0">
            <h3 className="font-display text-[clamp(1.45rem,6vw,2rem)] font-medium leading-[1.06] tracking-[-0.01em] md:text-[clamp(2.2rem,4.4vw,3.4rem)] md:leading-[1.04]">
              {project.title}
            </h3>
            <p className="mt-2.5 max-w-[460px] text-[12.5px] leading-relaxed text-white/85 md:mt-4 md:text-[15px]">
              {project.description}
            </p>

            <div className="mt-4 space-y-2 md:mt-6 md:space-y-3">
              <TagRow label="Skills" tags={project.skills} />
              <TagRow label="Tools" tags={project.tools} outlined />
            </div>

            {/* Action buttons: View Case Study + optional Live Website */}
            <div className="mt-5 flex flex-wrap items-center gap-2 md:mt-8 md:gap-3">
              <button
                type="button"
                onClick={() => onOpen(project.slug)}
                data-cursor="OPEN"
                className="rounded-full bg-[#FAF8F5] px-4 py-2 text-[11.5px] font-medium tracking-wide text-[#18181B] shadow-md transition-transform duration-300 hover:scale-[1.03] md:px-7 md:py-3.5 md:text-[13px]"
              >
                {hasVideo ? 'View Case Study + Demo →' : 'View Case Study →'}
              </button>

              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="VISIT ↗"
                  className="rounded-full border border-white/40 bg-white/10 px-4 py-2 text-[11.5px] font-medium tracking-wide text-[#FAF8F5] backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white/20 md:px-6 md:py-3.5 md:text-[13px]"
                >
                  Live Website ↗
                </a>
              )}
            </div>
          </div>

          {/* Right: Dual mobile screens OR single web preview (45%) */}
          {hasDualMobile ? (
            <div className="mx-auto flex w-full max-w-[240px] items-center justify-center gap-2.5 py-1 md:max-w-[360px] md:gap-4 md:py-2">
              {project.mobileImages!.slice(0, 2).map((src, i) => (
                <div
                  key={src}
                  className={`w-[48%] overflow-hidden rounded-[18px] border-[3px] border-[#18181B] bg-[#18181B] shadow-[0_24px_54px_rgba(0,0,0,0.45)] transition-transform duration-300 md:rounded-[26px] md:border-[4px] ${i === 0 ? '-translate-y-1.5 md:-translate-y-2' : 'translate-y-2 md:translate-y-3'
                    }`}
                >
                  <div className="mx-auto my-1 h-0.5 w-7 rounded-full bg-white/20 md:my-1.5 md:h-1 md:w-10" />
                  <img
                    src={src}
                    alt={`${project.title} screen ${i + 1}`}
                    className="aspect-[9/19] w-full rounded-[14px] object-cover md:rounded-[20px]"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-hidden rounded-lg shadow-[0_24px_60px_rgba(0,0,0,0.42)] ring-1 ring-white/20 md:rounded-xl">
              <ProjectPreview title={project.title} color={project.color} image={project.imageUrl} variant={index} />
            </div>
          )}
        </div>

        {/* Dimming layer driven by scroll */}
        <motion.div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: dim }} />
      </motion.article>
    </div>
  )
}

function TagRow({ label, tags, outlined = false }: { label: string; tags: string[]; outlined?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
      <span className="mr-0.5 w-9 text-[9px] font-medium uppercase tracking-[0.16em] text-white/55 md:mr-1 md:w-11 md:text-[10px] md:tracking-[0.2em]">
        {label}
      </span>
      {tags.map((t) => (
        <span
          key={t}
          className={`rounded-full px-2 py-0.5 text-[10px] tracking-wide md:px-3 md:py-1.5 md:text-[11.5px] ${outlined ? 'border border-white/35 text-white/90' : 'bg-white/15 text-white'
            }`}
        >
          {t}
        </span>
      ))}
    </div>
  )
}