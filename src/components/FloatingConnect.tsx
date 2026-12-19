import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export default function FloatingConnect() {
  const [visible, setVisible] = useState(true)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const contact = document.getElementById('contact')
    if (!contact) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting)
      },
      { threshold: 0.15 },
    )

    observer.observe(contact)
    return () => observer.disconnect()
  }, [])

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToContact}
          aria-label="Jump to contact section"
          initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut' }}
          className="
            fixed bottom-6 right-5 z-[60]
            inline-flex items-center gap-2.5
            rounded-full bg-[#B88B4A] px-5 py-3
            text-sm font-semibold tracking-wide text-white
            shadow-[0_5px_20px_rgba(184,139,74,0.28)]
            transition-all duration-300
            hover:-translate-y-1 hover:bg-[#A77B3D]
            hover:shadow-[0_8px_24px_rgba(184,139,74,0.38)]
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-[#B88B4A] focus-visible:ring-offset-2
          "
        >
          Let&apos;s Connect
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 8h10" />
            <path d="M8.5 3.5L13 8l-4.5 4.5" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  )
}