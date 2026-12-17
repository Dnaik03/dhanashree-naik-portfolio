// ============================================================
//  Header.tsx — fixed top bar
//   left   : DN monogram + name
//   centre : recessed segmented "pill" navigation with a sliding active pill
//   right  : Download Resume button (managed via content.ts) + mobile controls
// ============================================================
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import DNLogo from './DNLogo'
import { content } from '../data/content'
import type { Theme } from '../types'

interface HeaderProps {
  visible: boolean
  theme?: Theme
  onToggleTheme?: () => void
}

export default function Header({ visible, theme = 'light', onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const lockUntil = useRef(0)
  const isLight = theme === 'light'

  useEffect(() => {
    const ids = content.nav.map((n) => n.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockUntil.current) return
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) setMenuOpen(false)
  }, [visible])

  const go = (href: string) => {
    setActive(href.slice(1))
    lockUntil.current = Date.now() + 900
    setMenuOpen(false)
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
        {/* Desktop Header — exact original layout */}
        <div className="hidden grid-cols-[1fr_auto_1fr] items-center px-6 py-4 md:grid md:px-16 lg:px-24">
          <a
            href="#home"
            onClick={() => go('#home')}
            data-cursor="EXPLORE"
            className="flex items-center gap-3 justify-self-start"
          >
            <DNLogo size={26} />
            <span className="font-sans text-[13px] font-medium leading-[1.15] tracking-[0.14em]">
              {content.name.split(' ')[0]}
              <br />
              {content.name.split(' ')[1]}
            </span>
          </a>

          <nav
            className="hidden items-center gap-1 rounded-full border p-1.5 backdrop-blur-md lg:flex"
            style={{
              background: 'var(--nav-track)',
              borderColor: 'var(--nav-track-border)',
              boxShadow: 'var(--nav-track-shadow)',
            }}
          >
            {content.nav.map((item) => {
              const isActive = active === item.href.slice(1)
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => go(item.href)}
                  data-cursor="EXPLORE"
                  className={`relative rounded-full px-4 py-2 text-[13px] tracking-wide transition-colors duration-300 ${isActive ? 'font-medium' : 'text-[var(--nav-inactive)] hover:text-fg'
                    }`}
                  style={isActive ? { color: 'var(--nav-active-text)' } : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full"
                      style={{ background: 'var(--nav-active)', boxShadow: 'var(--nav-active-shadow)' }}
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
              className="hidden rounded-full border border-fg px-5 py-2 text-[12px] font-medium tracking-wide transition-colors duration-300 hover:bg-fg hover:text-bg sm:inline-block"
            >
              {content.resume.label} ↗
            </a>
          </div>
        </div>

        {/* Mobile Header (< md) — branding + resume download icon + theme toggle + menu */}
        <div className="relative z-50 flex w-full min-w-0 items-center justify-between gap-1.5 px-3 py-2.5 md:hidden">
          <a
            href="#home"
            onClick={() => go('#home')}
            className="flex min-w-0 shrink items-center gap-2"
          >
            <DNLogo size={20} />
            <span className="truncate font-sans text-[9px] font-medium leading-[1.15] tracking-[0.08em]">
              {content.name.split(' ')[0]}
              <br />
              {content.name.split(' ')[1]}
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
              <svg
                width="13"
                height="13"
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
                <span className="pointer-events-none text-[8px] text-[#C89D5C]">☀</span>
                <span className="pointer-events-none ml-auto text-[8px] text-[#C89D5C]">☾</span>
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
              aria-label="Toggle menu"
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="fixed inset-x-0 top-[49px] z-50 flex max-h-[calc(100svh-49px)] w-full max-w-full flex-col gap-2 overflow-y-auto border-b border-line bg-bg px-4 py-5 shadow-lg md:hidden"
        >
          {content.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => go(item.href)}
              className={`w-full min-w-0 truncate rounded-lg border border-line/60 px-3.5 py-2.5 text-base text-fg transition-colors hover:bg-fg/5 ${active === item.href.slice(1) ? 'bg-fg/5 font-medium' : ''
                }`}
            >
              {item.label}
            </a>
          ))}

          <a
            href={content.resume.href}
            download="Dhanashree_Naik_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full border border-fg px-6 py-3 text-[13px] font-medium tracking-wide text-fg transition-colors duration-300 hover:bg-fg hover:text-bg"
          >
            <span>{content.resume.label}</span>
            <span aria-hidden="true">↓</span>
          </a>
        </nav>
      )}
    </>
  )
}