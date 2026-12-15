// ============================================================
//  CompanyStrip.tsx — "WORKED WITH" logo row
//  Data lives in src/data/companiesData.ts
//  Hover: logo brightens + grows, and the custom cursor says "Visit ↗".
// ============================================================
import { motion } from 'framer-motion'
import { companies } from '../data/companiesData'
import { content } from '../data/content'

// Small monochrome monogram shapes (inline SVG) — one per company, cycling
function Monogram({ letter, shape }: { letter: string; shape: number }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6 }
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden>
      {shape === 0 && <circle cx="13" cy="13" r="11" {...common} />}
      {shape === 1 && <rect x="2" y="2" width="22" height="22" rx="6" {...common} />}
      {shape === 2 && <path d="M13 1.5 24.5 13 13 24.5 1.5 13Z" {...common} />}
      {shape === 3 && <path d="M13 2 23 7.5v11L13 24 3 18.5v-11Z" {...common} />}
      <text x="13" y="17.2" textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor" fontFamily="Inter, sans-serif">
        {letter}
      </text>
    </svg>
  )
}

// Different type styles so the strip feels like a row of distinct brands
const wordStyles = [
  'font-display text-[22px] font-semibold tracking-[0.04em]',
  'font-sans text-[17px] font-semibold tracking-[-0.01em]',
  'font-condensed text-[20px] font-bold uppercase tracking-[0.14em]',
  'font-display text-[22px] font-medium italic',
  'font-sans text-[16px] font-medium uppercase tracking-[0.2em]',
]

export default function CompanyStrip() {
  const list = companies.filter((c) => c.enabled !== false)

  return (
    <div className="mt-14">
      <p className="text-[11px] font-medium tracking-[0.32em] text-muted">{content.about.workedWithLabel}</p>

      <ul className="mt-4 flex flex-wrap items-center gap-x-12 gap-y-8">
        {list.map((c, i) => {
          const external = c.url !== '#'
          return (
            <li key={c.name}>
              <motion.a
                href={c.url}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer', 'data-cursor': 'Visit ↗' } : {})}
                className="flex items-center gap-2.5 text-fg"
                initial={{ opacity: 0.55, scale: 1 }}
                whileHover={{ opacity: 1, scale: 1.04 }}
                transition={{ duration: 0.25 }}
                aria-label={`${c.name}${external ? ' (opens in a new tab)' : ''}`}
              >
                {c.logo ? (
                  <img src={c.logo} alt={c.name} className="logo-mono h-7 w-auto" />
                ) : (
                  <>
                    <Monogram letter={c.name[0]} shape={i % 4} />
                    <span className={wordStyles[i % wordStyles.length]}>{c.name}</span>
                  </>
                )}
              </motion.a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
