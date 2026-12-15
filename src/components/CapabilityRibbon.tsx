// ============================================================
//  CapabilityRibbon.tsx — slim dual-track marquee (bottom of About)
//  Top track scrolls left, bottom track scrolls right. Pauses on hover.
//  Edit the phrases below. Colours come from --ribbon-* in index.css.
// ============================================================
const TRACK_ONE = [
  'PRODUCT MANAGEMENT',
  'UI/UX DESIGN',
  'AI / ML PRODUCTS',
  'PRODUCT STRATEGY',
  'USER EXPERIENCE',
  'DESIGN SYSTEMS',
  'PROTOTYPING',
]

const TRACK_TWO = [
  'PRODUCT ROADMAPPING',
  'USER RESEARCH',
  'PRD & EXECUTION',
  'SYSTEM ARCHITECTURE',
  'DATA-DRIVEN UX',
  'CROSS-FUNCTIONAL AGILE',
  '0-TO-1 LAUNCHES',
]

function Track({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  // Each half holds the list twice so it is always wider than a big screen; two halves make the seamless loop
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y" style={{ borderColor: 'var(--ribbon-line)' }}>
      <div className={`marquee-track py-3 ${reverse ? 'reverse' : ''}`}>
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
            {row.map((text, i) => (
              <span key={i} className="flex items-center whitespace-nowrap">
                <span className="px-6 font-condensed text-[16px] font-bold uppercase tracking-[0.18em] sm:text-[17px]">
                  {text}
                </span>
                <span className="text-[14px] text-accent">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function CapabilityRibbon() {
  return (
    <div className="ribbon mt-28" style={{ background: 'var(--ribbon-bg)', color: 'var(--ribbon-text)' }}>
      <Track items={TRACK_ONE} />
      <Track items={TRACK_TWO} reverse />
    </div>
  )
}
