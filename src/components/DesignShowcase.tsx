// ============================================================
//  DesignShowcase.tsx — Crate 04: Behance Visual & Brand Design
//  - <= 4 items: static responsive grid (no vertical scroll spacer)
//  - >  4 items: scroll-linked horizontal showcase track
//  - Full / multi-image preview lightbox + SEO microdata
// ============================================================
import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { BEHANCE_PROFILE_URL, designItems, type DesignItem } from '../data/designShowcaseData'
import { ArrowIcon } from './Icons'

const MAX_RECENT = 6
const STATIC_GRID_THRESHOLD = 4

function getBehanceHref(item: DesignItem | null): string {
  return item?.behanceUrl?.trim() || BEHANCE_PROFILE_URL
}

function getPreviewImages(item: DesignItem): string[] {
  const list = item.gallery?.length ? item.gallery : [item.imageUrl]
  return list.filter((src): src is string => Boolean(src && src.trim()))
}

interface DesignCardProps {
  item: DesignItem
  position: number
  onOpen: (item: DesignItem) => void
  className?: string
}

function DesignCard({ item, position, onOpen, className = '' }: DesignCardProps) {
  const behanceHref = getBehanceHref(item)
  const totalSlides = getPreviewImages(item).length

  return (
    <article
      itemScope
      itemProp="itemListElement"
      itemType="https://schema.org/ListItem"
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-bg shadow-[0_14px_36px_rgba(0,0,0,0.08)] ${className}`}
    >
      <meta itemProp="position" content={String(position)} />

      {/* Direct Behance link */}
      <a
        href={behanceHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${item.title} on Behance`}
        data-cursor="BEHANCE ↗"
        className="group/arrow absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black"
      >
        <span className="transition-transform duration-200 group-hover/arrow:translate-x-0.5 group-hover/arrow:-translate-y-0.5">
          <ArrowIcon />
        </span>
      </a>

      {/* Interactive preview trigger */}
      <button
        type="button"
        onClick={() => onOpen(item)}
        data-cursor="PREVIEW"
        aria-label={`Preview ${item.title}`}
        className="flex flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/5">
          <img
            src={item.imageUrl}
            alt={`${item.title} — ${item.category} design`}
            loading="lazy"
            itemProp="image"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {totalSlides > 1 && (
            <span className="absolute bottom-3 right-3 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-medium tracking-wider text-white backdrop-blur-sm">
              {totalSlides} views
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-4" itemProp="item" itemScope itemType="https://schema.org/CreativeWork">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted" itemProp="genre">
              {item.category}
            </p>
            <h3 className="mt-1 font-display text-[20px] leading-snug" itemProp="name">
              {item.title}
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted" itemProp="description">
              {item.description}
            </p>
          </div>
          <link itemProp="url" href={behanceHref} />
        </div>
      </button>
    </article>
  )
}

export default function DesignShowcase() {
  const [open, setOpen] = useState<DesignItem | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const trackWrapperRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const rowRef = useRef<HTMLDivElement>(null)
  const [maxShift, setMaxShift] = useState(0)

  const validItems = useMemo(
    () =>
      designItems
        .filter((item) => Boolean(item.id?.trim()) && Boolean(item.imageUrl?.trim()))
        .slice(0, MAX_RECENT),
    [],
  )

  const isEmpty = validItems.length === 0
  const useHorizontalScroll = validItems.length > STATIC_GRID_THRESHOLD

  useEffect(() => {
    setActiveSlide(0)
  }, [open])

  useEffect(() => {
    if (isEmpty || !useHorizontalScroll) {
      setMaxShift(0)
      return
    }

    const measure = () => {
      const viewportWidth = viewportRef.current?.clientWidth ?? 0
      const rowWidth = rowRef.current?.scrollWidth ?? 0
      setMaxShift(Math.max(0, rowWidth - viewportWidth))
    }

    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [validItems.length, isEmpty, useHorizontalScroll])

  const { scrollYProgress } = useScroll({
    target: trackWrapperRef,
    offset: ['start start', 'end end'],
  })

  const x = useTransform(scrollYProgress, [0, 1], useHorizontalScroll ? [-maxShift, 0] : [0, 0])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const modalImages = open ? getPreviewImages(open) : []
  const currentModalImage = modalImages[activeSlide] ?? open?.imageUrl ?? ''

  return (
    <div
      itemScope
      itemType="https://schema.org/ItemList"
      aria-label="Visual and brand design showcase"
      className="mx-auto max-w-[1240px]"
    >
      <meta itemProp="numberOfItems" content={String(validItems.length)} />

      {isEmpty ? (
        <div className="rounded-3xl border border-dashed border-line bg-bg px-6 py-16 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">Visual &amp; Brand Design</p>
          <h3 className="mt-3 font-display text-[clamp(1.8rem,3.5vw,2.6rem)]">Coming Soon</h3>
          <p className="mx-auto mt-2 max-w-md text-[14.5px] text-muted">
            New Behance design cards are being curated. Add items with an <code className="text-fg">id</code> and{' '}
            <code className="text-fg">imageUrl</code> in <code className="text-fg">src/data/designShowcaseData.ts</code> to
            display them here.
          </p>
        </div>
      ) : useHorizontalScroll ? (
        <div
          ref={trackWrapperRef}
          
          style={{ minHeight: `${Math.max(170, validItems.length * 38)}vh` }}
        >
          <div ref={viewportRef} className="sticky top-24 overflow-hidden py-4">
            <motion.div ref={rowRef} style={{ x }} className="flex w-max flex-nowrap gap-5 will-change-transform">
              {validItems.map((item, index) => (
                <DesignCard
                  key={item.id}
                  item={item}
                  position={index + 1}
                  onOpen={setOpen}
                  className="w-[300px] shrink-0 sm:w-[330px]"
                />
              ))}
            </motion.div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {validItems.map((item, index) => (
            <DesignCard key={item.id} item={item} position={index + 1} onOpen={setOpen} />
          ))}
        </div>
      )}

      {/* Full & Multi-Image Preview Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] grid place-items-center bg-black/75 p-4 backdrop-blur-sm md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={open.title}
              className="flex max-h-[92vh] w-full max-w-[1060px] flex-col overflow-hidden rounded-3xl bg-bg text-fg shadow-2xl"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">{open.category}</p>
                  <h3 className="font-display text-[22px] leading-tight">{open.title}</h3>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={getBehanceHref(open)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="BEHANCE ↗"
                    className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-[12.5px] font-medium text-bg transition-opacity hover:opacity-90"
                  >
                    Behance
                    <ArrowIcon />
                  </a>
                  <button
                    type="button"
                    onClick={() => setOpen(null)}
                    data-cursor="CLOSE"
                    className="rounded-full border border-fg px-4 py-2 text-[12.5px] font-medium transition-colors hover:bg-fg hover:text-bg"
                  >
                    Close ✕
                  </button>
                </div>
              </div>

              <div className="flex min-h-[300px] flex-1 items-center justify-center overflow-y-auto bg-black/5 p-4 md:p-6">
                <img
                  src={currentModalImage}
                  alt={`${open.title} — view ${activeSlide + 1}`}
                  className="max-h-[60vh] w-auto max-w-full rounded-xl object-contain shadow-lg"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-6 py-4">
                <p className="max-w-xl text-[13.5px] leading-relaxed text-muted">{open.description}</p>

                {modalImages.length > 1 && (
                  <div className="flex items-center gap-2">
                    {modalImages.map((src, idx) => (
                      <button
                        key={`${src}-${idx}`}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`View ${open.title} image ${idx + 1}`}
                        className={`h-12 w-16 overflow-hidden rounded-lg border transition-all ${activeSlide === idx
                            ? 'border-fg ring-2 ring-fg/25'
                            : 'border-line opacity-65 hover:opacity-100'
                          }`}
                      >
                        <img src={src} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}