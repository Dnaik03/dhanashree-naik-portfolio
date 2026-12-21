import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

interface StickerItem {
  id: string
  title: string
  image: string
  className: string
  rotate: number
  width: string
}

interface ThoughtItem {
  text: string
  className: string
  rotate: number
}

const STICKERS: StickerItem[] = [
  {
    id: 'ramen',
    title: 'Ramen nights',
    image: '/images-optimized/hero/ramen.webp',
    className: 'left-[-3%] top-[13%] md:left-[-24%] md:top-[7%]',
    rotate: -8,
    width: 'w-[105px] sm:w-[130px]',
  },
  {
    id: 'music',
    title: 'Live for music',
    image: '/images-optimized/hero/concert.webp',
    className: 'right-[-3%] top-[17%] md:right-[-24%] md:top-[10%]',
    rotate: 7,
    width: 'w-[105px] sm:w-[130px]',
  },
  {
    id: 'art',
    title: 'Art & little things',
    image: '/images-optimized/hero/art.webp',
    className: 'left-[-3%] bottom-[15%] md:left-[-13%] md:bottom-[16%]',
    rotate: 6,
    width: 'w-[105px] sm:w-[130px]',
  },
  {
    id: 'swiftie',
    title: 'Forever a Swiftie',
    image: '/images-optimized/hero/taylor-swift.webp',
    className: 'right-[-3%] bottom-[16%] md:right-[-24%] md:bottom-[9%]',
    rotate: -6,
    width: 'w-[105px] sm:w-[130px]',
  },
  {
    id: 'poetry',
    title: 'Words & poetry',
    image: '/images-optimized/hero/poetry.webp',
    className: 'left-[36%] top-[-1%] md:left-[37%] md:top-[-10%]',
    rotate: 4,
    width: 'w-[92px] sm:w-[112px]',
  },
]

const THOUGHTS: ThoughtItem[] = [
  {
    text: 'Details, deliberately.',
    className: 'left-[-4%] top-[92%] md:left-[-18%] md:top-[39%]',
    rotate: -5,
  },
  {
    text: 'Creative by nature.',
    className: 'right-[-55%] top-[13%] md:right-[-98%] md:top-[80%]',
    rotate: 5,
  },
  {
    text: 'A little movie magic.',
    className: 'left-[-4%] bottom-[8%] md:left-[-17%] md:bottom-[8%]',
    rotate: 3,
  },
  {
    text: 'Palette in progress.',
    className: 'right-[-9%] bottom-[44%] md:right-[-18%] md:bottom-[45%]',
    rotate: -4,
  },
  {
    text: 'Cheesecake enthusiast.',
    className: 'right-[-9%] bottom-[28%] md:right-[-18%] md:bottom-[2%]',
    rotate: 2,
  },
]

interface Props {
  open: boolean
}

export default function PersonalStickers({ open }: Props) {
  const reducedMotion = useReducedMotion()

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="personal-stickers-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.25 }}
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          {STICKERS.map((sticker, index) => (
            <motion.div
              key={sticker.id}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.65, y: 22, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: sticker.rotate }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: 15 }}
              transition={{
                type: 'spring',
                stiffness: 210,
                damping: 18,
                delay: reducedMotion ? 0 : index * 0.12,
              }}
              className={`absolute z-30 ${sticker.className} ${sticker.width}`}
            >
              <div className="border border-[#D8C49D] bg-[#FFFCF5] p-1.5 shadow-[0_8px_22px_rgba(70,50,25,0.20)] sm:p-2">
                <img
                  src={sticker.image}
                  alt={sticker.title}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] w-full object-cover"
                  draggable={false}
                />
                <p className="pt-2 text-center font-serif text-[9px] text-[#51483D] sm:text-[11px]">
                  {sticker.title}
                </p>
              </div>
            </motion.div>
          ))}

          {THOUGHTS.map((thought, index) => (
            <motion.span
              key={thought.text}
              initial={reducedMotion ? false : { opacity: 0, y: 10, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: thought.rotate }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                delay: reducedMotion ? 0 : 0.35 + index * 0.13,
              }}
              className={`
                absolute z-20 whitespace-nowrap rounded-full
                border border-[#C8A66B]/50 bg-[#FFFCF4]/95
                px-2.5 py-1 font-display text-[9px] italic
                text-[#66533B] shadow-sm sm:text-[11px]
                ${thought.className}
              `}
            >
              {thought.text}
            </motion.span>
          ))}

          <motion.div
            key="greeting"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.5, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: 8 }}
            transition={{
              type: 'spring',
              stiffness: 250,
              damping: 17,
              delay: reducedMotion ? 0 : 0.8,
            }}
            className="
              absolute right-[4%] top-[-30%] z-40
              rounded-2xl rounded-bl-sm border border-[#C6A15B]
              bg-[#FFFCF4] px-4 py-2 font-display text-base
              italic text-[#765A32] shadow-md
              sm:right-[7%] sm:top-[-5%] sm:text-lg
            "
          >
            Hello!!
            <span className="absolute -bottom-1 left-3 h-2 w-2 rotate-45 border-b border-l border-[#C6A15B] bg-[#FFFCF4]" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}