// ============================================================
//  Header.tsx — fixed top bar
//   left   : DN monogram + name
//   centre : recessed segmented "pill" navigation with a sliding active pill
//   right  : Download Resume button (managed via content.ts)
// ============================================================
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import DNLogo from './DNLogo'
import { content } from '../data/content'

export default function Header({ visible }: { visible: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const lockUntil = useRef(0)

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

  const go = (href: string) => {
    setActive(href.slice(1))
    lockUntil.current = Date.now() + 900
    setMenuOpen(false)
  }

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-bg/60 backdrop-blur-md"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -12 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center px-6 py-4 md:px-16 lg:px-24">
        {/* Logo + name */}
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

        {/* Centre: recessed track holding the links */}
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

        {/* Right: Download Resume button spaced cleanly away from the pull-string lamp */}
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

          {/* Mobile menu button */}
          <button
            className="text-[13px] tracking-wide lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-5 border-t border-line bg-bg/95 px-6 py-6 backdrop-blur lg:hidden">
          {content.nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => go(item.href)} className="text-lg">
              {item.label}
            </a>
          ))}
          <a
            href={content.resume.href}
            download="Dhanashree_Naik_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-1 inline-block w-fit rounded-full border border-fg px-6 py-3 text-[13px] font-medium tracking-wide transition-colors duration-300 hover:bg-fg hover:text-bg"
          >
            {content.resume.label} ↗
          </a>
        </nav>
      )}
    </motion.header>
  )
}