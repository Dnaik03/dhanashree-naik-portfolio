// ============================================================
//  Icons.tsx — small shared icons (stroke icons use currentColor, so they follow the theme)
// ============================================================
import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

const base = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const GitHubIcon = (p: P) => (
  <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden {...p}>
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
)

export const BehanceIcon = (p: P) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M8.84 10.83c.86-.42 1.32-1.13 1.32-2.08 0-1.91-1.36-2.75-3.48-2.75H1.5v12h5.35c2.37 0 3.85-1.12 3.85-3.2 0-1.46-.7-2.36-1.86-2.77zM4.2 8.22h2.14c.88 0 1.4.38 1.4 1.13 0 .78-.54 1.18-1.44 1.18H4.2V8.22zm2.36 7.56H4.2v-2.7h2.42c1.05 0 1.62.46 1.62 1.36 0 .92-.6 1.34-1.68 1.34zM18.35 7.4h-4.5v1.35h4.5V7.4zm-2.2 2.2c-2.34 0-3.95 1.66-3.95 4.24 0 2.66 1.56 4.28 4.04 4.28 1.88 0 3.24-.94 3.68-2.55h-2.16c-.24.54-.78.84-1.46.84-1.08 0-1.76-.66-1.84-1.84h5.74c.04-.24.06-.52.06-.78 0-2.48-1.44-4.17-3.71-4.17zm-1.75 3.34c.14-.92.76-1.52 1.72-1.52.98 0 1.58.58 1.68 1.52H14.4z" />
  </svg>
)

export const VercelIcon = (p: P) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12 3 22.5 21h-21Z" />
  </svg>
)

export const MailIcon = (p: P) => (
  <svg {...base} aria-hidden {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7.5 8 6 8-6" />
  </svg>
)

export const CopyIcon = (p: P) => (
  <svg {...base} aria-hidden {...p}>
    <rect x="9" y="9" width="11" height="11" rx="2.5" />
    <path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" />
  </svg>
)

export const ArrowIcon = (p: P) => (
  <svg {...base} width={16} height={16} aria-hidden {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

// Pillar icons for the Experience section
export const PillarIcons = {
  compass: (p: P) => (
    <svg {...base} aria-hidden {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </svg>
  ),
  loop: (p: P) => (
    <svg {...base} aria-hidden {...p}>
      <path d="M4 12a8 8 0 0 1 13.5-5.8L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.5 5.8L4 15.5M4 20v-4.5h4.5" />
    </svg>
  ),
  stack: (p: P) => (
    <svg {...base} aria-hidden {...p}>
      <path d="m12 3 9 4.5-9 4.5-9-4.5zM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
    </svg>
  ),
  shield: (p: P) => (
    <svg {...base} aria-hidden {...p}>
      <path d="M12 3 5 6v5.5c0 4.2 2.9 7.6 7 9 4.1-1.4 7-4.8 7-9V6z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </svg>
  ),
  doc: (p: P) => (
    <svg {...base} aria-hidden {...p}>
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v4h4M10 12h5M10 16h5" />
    </svg>
  ),
  check: (p: P) => (
    <svg {...base} aria-hidden {...p}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="m8.5 12.2 2.4 2.4 4.6-5" />
    </svg>
  ),
  users: (p: P) => (
    <svg {...base} aria-hidden {...p}>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.6a3.2 3.2 0 0 1 0 5.8M17.5 14.2A5.5 5.5 0 0 1 20.5 19" />
    </svg>
  ),
  brush: (p: P) => (
    <svg {...base} aria-hidden {...p}>
      <path d="m14.5 4.5 5 5-8 8-5-5z" />
      <path d="M6.5 12.5 4 20l7.5-2.5" />
    </svg>
  ),
}
