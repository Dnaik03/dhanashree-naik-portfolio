// ============================================================
//  Header.tsx — fixed top bar
//   left   : DN monogram + name
//   centre : recessed segmented "pill" navigation with a sliding active pill
//   right  : Download Resume button (managed via content.ts) + mobile controls
// ============================================================
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import DNLogo from './DNLogo'
import { content } from '../data/content'
import type { Theme } from '../types'

interface HeaderProps {
  visible: boolean
  theme?: Theme
  onToggleTheme?: () => void
}

function ResumeIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 2.5v7.5" />
      <path d="M4.5 6.8L8 10.3l3.5-3.5" />
      <path d="M2.5 13h11" />
    </svg>
  )
}

export default function Header({ visible, theme = 'light', onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState<string | null>('home')
  const lockUntil = useRef(0)
  const unlockTimer = useRef<number | null>(null)
  const isLight = theme === 'light'
  const [firstName, ...restName] = content.name.split(' ')
  const lastName = restName.join(' ')

  const computeActiveSection = useCallback(() => {
    if (Date.now() < lockUntil.current) return

    const navIds = content.nav.map((n) => n.href.replace(/^#/, ''))
    const elements = navIds
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((item): item is { id: string; el: HTMLElement } => item.el !== null)

    if (elements.length === 0) return

    // Near the top of the page, always highlight home if present in nav
    if (window.scrollY < 120) {
      setActive(navIds.includes('home') ? 'home' : null)
      return
    }

    const headerOffset = 120
    let currentId: string | null = null

    // Pick the last section whose top has passed the header threshold
    for (const { id, el } of elements) {
      const rect = el.getBoundingClientRect()
      if (rect.top <= headerOffset) {
        currentId = id
      }
    }

    // If scrolled past the bottom of the last nav section (e.g., into #contact or footer),
    // clear the active pill unless #contact is in content.nav.
    const last = elements[elements.length - 1]
    const lastRect = last.el.getBoundingClientRect()
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24
    if (!nearBottom && lastRect.bottom < headerOffset && currentId === last.id) {
      currentId = null
    }

    setActive(currentId)
  }, [])

  useEffect(() => {
    let rafId = 0

    const scheduleCheck = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        computeActiveSection()
      })
    }

    computeActiveSection()

    const observer = new IntersectionObserver(scheduleCheck, {
      rootMargin: '-12% 0px -55% 0px',
      threshold: [0, 0.15, 0.35, 0.6],
    })

    for (const item of content.nav) {
      const id = item.href.replace(/^#/, '')
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    window.addEventListener('scroll', scheduleCheck, { passive: true })
    window.addEventListener('resize', scheduleCheck, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scheduleCheck)
      window.removeEventListener('resize', scheduleCheck)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [computeActiveSection])

  useEffect(() => {
    if (!visible) setMenuOpen(false)
  }, [visible])

  useEffect(() => {
    return () => {
      if (unlockTimer.current) window.clearTimeout(unlockTimer.current)
    }
  }, [])

  const go = (href: string, e?: MouseEvent<HTMLAnchorElement>) => {
    const id = href.replace(/^#/, '')
    const target = document.getElementById(id)

    if (e && target) {
      e.preventDefault()
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
      window.history.replaceState(null, '', href)
    }

    setActive(id)
    lockUntil.current = Date.now() + 900
    setMenuOpen(false)

    if (unlockTimer.current) window.clearTimeout(unlockTimer.current)
    unlockTimer.current = window.setTimeout(() => {
      lockUntil.current = 0
      computeActiveSection()
    }, 950)
  }

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-40 w-full max-w-full border-b border-line/60 bg-bg/60 backdrop-blur-md"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -12 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{ pointerEvents: visible ? 'auto' : 'none' }}
      >
        {/* Desktop Header */}
        <div className="hidden grid-cols-[1fr_auto_1fr] items-center px-6 py-4 md:grid md:px-16 lg:px-24">
          <a
            href="#home"
            onClick={(e) => go('#home', e)}
            data-cursor="EXPLORE"
            aria-label={`${content.name} — Home`}
            className="flex items-center gap-3 justify-self-start"
          >
            <DNLogo size={26} />
            <span className="font-sans text-[13px] font-medium leading-[1.15] tracking-[0.14em]">
              {firstName}
              {lastName && (
                <>
                  <br />
                  {lastName}
                </>
              )}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border p-1.5 backdrop-blur-md lg:flex"
            style={{
              background: 'var(--nav-track)',
              borderColor: 'var(--nav-track-border)',
              boxShadow: 'var(--nav-track-shadow)',
            }}
          >
            {content.nav.map((item) => {
              const sectionId = item.href.replace(/^#/, '')
              const isActive = active === sectionId
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => go(item.href, e)}
                  data-cursor="EXPLORE"
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-4 py-2 text-[13px] tracking-wide transition-colors duration-300 ${isActive ? 'font-medium' : 'text-[var(--nav-inactive)] hover:text-fg'
                    }`}
                  style={isActive ? { color: 'var(--nav-active-text)' } : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: 'var(--nav-active)',
                        boxShadow: 'var(--nav-active-shadow)',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              )
            })}
          </nav>

          <div className="col-start-3 mr-16 flex items-center justify-end gap-3 md:mr-20 lg:mr-14">
            <a
              href={content.resume.href}
              download="Dhanashree_Naik_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="
                hidden sm:inline-flex items-center gap-2
                rounded-full bg-[#B88B4A] px-5 py-2.5
                text-[12px] font-semibold tracking-wide text-white
                shadow-[0_3px_12px_rgba(184,139,74,0.22)]
                transition-all duration-300
                hover:-translate-y-0.5 hover:bg-[#A77B3D]
                hover:shadow-[0_5px_16px_rgba(184,139,74,0.32)]
              "
            >
              {content.resume.label}
              <ResumeIcon size={14} />
            </a>
          </div>
        </div>

        {/* Mobile Header (< md) */}
        <div className="relative z-50 flex w-full min-w-0 items-center justify-between gap-1.5 px-3 py-2.5 md:hidden">
          <a
            href="#home"
            onClick={(e) => go('#home', e)}
            aria-label={`${content.name} — Home`}
            className="flex min-w-0 shrink items-center gap-2"
          >
            <DNLogo size={20} />
            <span className="truncate font-sans text-[9px] font-medium leading-[1.15] tracking-[0.08em]">
              {firstName}
              {lastName && (
                <>
                  <br />
                  {lastName}
                </>
              )}
            </span>
          </a>

          <div className="relative z-[60] flex shrink-0 items-center gap-1.5">
            <a
              href={content.resume.href}
              download="Dhanashree_Naik_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download resume"
              title={content.resume.label}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-accent hover:bg-fg/5"
            >
              <ResumeIcon size={13} />
            </a>

            {onToggleTheme && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onToggleTheme()
                }}
                aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
                aria-pressed={!isLight}
                title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
                className="relative flex h-6 w-10 shrink-0 items-center rounded-full border border-[#C89D5C]/60 bg-bg/90 px-1 shadow-sm backdrop-blur-md"
              >
                <span className="pointer-events-none text-[8px] text-[#C89D5C]" aria-hidden="true">
                  ☀
                </span>
                <span className="pointer-events-none ml-auto text-[8px] text-[#C89D5C]" aria-hidden="true">
                  ☾
                </span>
                <motion.span
                  className="pointer-events-none absolute left-[3px] h-4 w-4 rounded-full border border-[#C89D5C]/50 bg-gradient-to-br from-[#f0d9a8] to-[#a77b3d] shadow-sm"
                  animate={{ x: isLight ? 0 : 16 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                />
              </button>
            )}

            <button
              type="button"
              className="relative z-[70] flex h-7 cursor-pointer items-center justify-center rounded-full border border-fg/30 bg-bg px-2.5 text-[11px] font-medium tracking-wide text-fg transition-colors hover:bg-fg/5 active:bg-fg/10"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 top-[49px] z-50 flex max-h-[calc(100svh-49px)] w-full max-w-full flex-col gap-2 overflow-y-auto border-b border-line bg-bg px-4 py-5 shadow-lg md:hidden"
        >
          {content.nav.map((item) => {
            const isActive = active === item.href.replace(/^#/, '')
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => go(item.href, e)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full min-w-0 truncate rounded-lg border border-line/60 px-3.5 py-2.5 text-base text-fg transition-colors hover:bg-fg/5 ${isActive ? 'bg-fg/5 font-medium' : ''
                  }`}
              >
                {item.label}
              </a>
            )
          })}

          <a
            href={content.resume.href}
            download="Dhanashree_Naik_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full border border-fg px-6 py-3 text-[13px] font-medium tracking-wide text-fg transition-colors duration-300 hover:bg-fg hover:text-bg"
          >
            <span>{content.resume.label}</span>
            <ResumeIcon size={14} />
          </a>
        </nav>
      )}
    </>
  )
}