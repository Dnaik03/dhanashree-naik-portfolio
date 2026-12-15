// ============================================================
//  ProjectCard.tsx — one card in the sticky stacking deck
//  Supports single web preview OR dual staggered mobile screens,
//  plus an automatic "Live Website ↗" button when finalDesign.liveUrl is set.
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
  const liveUrl = project.liveUrl

  return (
    <div className="sticky mb-12" style={{ top: 110 + index * 20 }}>
      <motion.article
        className="relative mx-auto max-w-[1040px] overflow-hidden rounded-2xl p-7 text-[#FAF8F5] shadow-[0_24px_60px_rgba(0,0,0,0.28)] md:p-10"
        style={{ backgroundColor: project.color, scale, transformOrigin: 'top center' }}
      >
        {/* Top metadata bar */}
        <div className="flex items-center justify-between border-b border-white/20 pb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-white/75">
          <span>{project.year}</span>
          <span>
            {project.company} / {categoryLabel[project.category]}
          </span>
        </div>

        <div className="mt-8 grid items-center gap-10 md:grid-cols-[55fr_45fr]">
          {/* Left: text (55%) */}
          <div>
            <h3 className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.01em]">
              {project.title}
            </h3>
            <p className="mt-4 max-w-[440px] text-[15px] leading-relaxed text-white/80">{project.description}</p>

            <div className="mt-6 space-y-3">
              <TagRow label="Skills" tags={project.skills} />
              <TagRow label="Tools" tags={project.tools} outlined />
            </div>

            {/* Action buttons: View Case Study + optional Live Website */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpen(project.slug)}
                data-cursor="OPEN"
                className="rounded-full bg-[#FAF8F5] px-7 py-3.5 text-[13px] font-medium tracking-wide text-[#18181B] shadow-md transition-transform duration-300 hover:scale-[1.03]"
              >
                View Case Study →
              </button>

              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="VISIT ↗"
                  className="rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-[13px] font-medium tracking-wide text-[#FAF8F5] backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white/20"
                >
                  Live Website ↗
                </a>
              )}
            </div>
          </div>

          {/* Right: Dual mobile screens OR single web preview (45%) */}
          {hasDualMobile ? (
            <div className="mx-auto flex w-full max-w-[360px] items-center justify-center gap-4 py-2">
              {project.mobileImages!.slice(0, 2).map((src, i) => (
                <div
                  key={src}
                  className={`w-[48%] overflow-hidden rounded-[26px] border-[4px] border-[#18181B] bg-[#18181B] shadow-[0_24px_54px_rgba(0,0,0,0.45)] transition-transform duration-300 ${i === 0 ? '-translate-y-2' : 'translate-y-3'
                    }`}
                >
                  <div className="mx-auto my-1.5 h-1 w-10 rounded-full bg-white/20" />
                  <img
                    src={src}
                    alt={`${project.title} screen ${i + 1}`}
                    className="aspect-[9/19] w-full rounded-[20px] object-cover"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.42)] ring-1 ring-white/20">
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
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 w-11 text-[10px] font-medium uppercase tracking-[0.2em] text-white/55">{label}</span>
      {tags.map((t) => (
        <span
          key={t}
          className={`rounded-full px-3 py-1.5 text-[11.5px] tracking-wide ${outlined ? 'border border-white/35 text-white/90' : 'bg-white/15 text-white'
            }`}
        >
          {t}
        </span>
      ))}
    </div>
  )
}