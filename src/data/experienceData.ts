// ------------------------------------------------------------
//  Experience & Education section (03) — edit here
// ------------------------------------------------------------
export type PillarIcon =
  | 'compass'
  | 'loop'
  | 'stack'
  | 'shield'
  | 'doc'
  | 'check'
  | 'users'
  | 'brush'

export interface Pillar {
  icon: PillarIcon
  title: string
  body: string
}

export interface Role {
  id: string
  company: string
  role: string
  period: string
  duration?: string
  project?: string
  link?: { label: string; url: string }
  products?: { title: string; products: string[] }
  pillars: Pillar[]
  /** Optional photo revealed as a floating memory box when hovering the card header */
  memoryImage?: string
  memoryCaption?: string
  memoryAlt?: string
}

export interface EducationItem {
  id: string
  degree: string
  badge?: string
  institution: string
  period: string
  score: string
  featured?: boolean
  /** Optional photo revealed as a floating memory box when hovering this card */
  memoryImage?: string
  memoryCaption?: string
  memoryAlt?: string
}

export const roles: Role[] = [
  {
    id: 'absynergy',
    company: 'ABsynergy',
    role: 'Freelance Product Associate',
    period: 'Aug 2026 — Sept 2026',
    project: 'Corporate Website Development',
    link: { label: 'Visit absynergy.co.in', url: 'https://www.absynergy.co.in/' },
    memoryImage: '/images-optimized/experience/Absynergy.webp',
    memoryCaption: 'ABsynergy Launch · 2026',
    memoryAlt: 'ABsynergy corporate website launch memory from 2026',
    pillars: [
      {
        icon: 'compass',
        title: 'Product Discovery & Requirements',
        body: 'Gathered client requirements and translated business goals into PRDs, user workflows, and specs for an 11-module end-to-end corporate website (2–3 sections each).',
      },
      {
        icon: 'loop',
        title: 'Product Lifecycle & Coordination',
        body: 'Aligned client and developer feedback to ship the full site on schedule, including 2 lead-capture forms and a multi-format gallery supporting images, videos, and PDFs.',
      },
      {
        icon: 'stack',
        title: 'Technical Research & Stack Decisions',
        body: 'Evaluated Pixieset, YouTube, and Google Drive integrations and architected a lightweight Google Sheets CMS workflow for low-cost maintenance.',
      },
      {
        icon: 'shield',
        title: 'Brand, QA & Deployment',
        body: 'Designed the official ABsynergy logo and brand guidelines, ran UAT and functional validation across all 11 modules, and supported GitHub, Vercel, and Hostinger deployment.',
      },
    ],
  },
  {
    id: 'techwalnut',
    company: 'TechWalnut Innovations LLP',
    role: 'Product Intern',
    period: 'Aug 2025 — Aug 2026',
    duration: '1 Year',
    memoryImage: '/images-optimized/experience/Techwalnut.webp',
    memoryCaption: 'TechWalnut · 6 Products',
    memoryAlt: 'TechWalnut Innovations LLP team memory photo',
    products: {
      title: '6 Core Products Shipped (Web · Mobile · Hardware)',
      products: [
        'Lively Libraries',
        'MazaCard',
        'MOS',
        'ZSI',
        'GEV',
        'SMI Attendance System',
      ],
    },
    pillars: [
      {
        icon: 'users',
        title: 'Product Strategy & UX',
        body: 'Designed and improved 40+ mobile & web screens across 6 core products, mapping business workflows with cross-functional teams to close usability gaps.',
      },
      {
        icon: 'doc',
        title: 'Technical Documentation',
        body: 'Authored 20+ product documents including PRDs, functional specs, user manuals, FAQs, QA reports, and operational guides.',
      },
      {
        icon: 'check',
        title: 'QA, UAT & Edge-Case Validation',
        body: 'Logged 500+ bugs (P1–P4) and 300+ enhancements across 6 applications, and tested 4+ hardware & software prototypes end-to-end.',
      },
      {
        icon: 'brush',
        title: 'Product Operations & Branding',
        body: 'Produced 50+ marketing & brand assets—from brochures, pitch decks, and interactive prototypes to print collateral (flyers, banners, badges, stickers, merch)—alongside client onboarding.',
      },
    ],
  },
]

// What each product covers (shown as a tooltip line under the product pills)
export const productDomains: Record<string, string> = {
  'Lively Libraries': 'Library management',
  MazaCard: 'Digital identity (NFC/QR)',
  MOS: 'Software lifecycle management',
  ZSI: 'Zoological information & visitor engagement',
  GEV: 'Industrial manufacturing monitoring',
  'SMI Attendance System': 'Construction workforce management',
}

export const education: EducationItem[] = [
  {
    id: 'mca-rbu',
    degree: 'Master of Computer Application (MCA)',
    badge: 'AI & ML Specialization',
    institution: 'Ramdeobaba University, Nagpur',
    period: 'Sept 2024 — Aug 2026',
    score: 'CGPA: 9.19 / 10',
    featured: true,
    memoryImage: '/images-optimized/experience/MCA.webp',
    memoryCaption: 'RBU Nagpur · MCA (AI & ML)',
    memoryAlt: 'Master of Computer Application memory at Ramdeobaba University, Nagpur',
  },
  {
    id: 'bca-dbac',
    degree: 'Bachelor of Computer Application (BCA)',
    institution: 'Dr. Babasaheb Ambedkar College, Deekshabhoomi, Nagpur',
    period: 'Sept 2021 — Apr 2024',
    score: 'CGPA: 8.11 / 10',
    featured: false,
    memoryImage: '/images-optimized/experience/BCA.webp',
    memoryCaption: 'Deekshabhoomi · BCA Grad',
    memoryAlt: 'Bachelor of Computer Application graduation memory at Dr. Babasaheb Ambedkar College, Nagpur',
  },
]