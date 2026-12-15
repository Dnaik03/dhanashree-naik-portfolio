// ------------------------------------------------------------
//  Experience & Education section (03) — edit here
// ------------------------------------------------------------
export type PillarIcon = 'compass' | 'loop' | 'stack' | 'shield' | 'doc' | 'check' | 'users' | 'brush'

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
  /** Optional photo revealed as a floating memory box when hovering this card */
  memoryImage?: string
  memoryCaption?: string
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
}

export const roles: Role[] = [
  {
    id: 'absynergy',
    company: 'ABsynergy',
    role: 'Freelance Product Associate',
    period: 'Aug 2026 — Sept 2026',
    project: 'Corporate Website Development',
    link: { label: 'Visit absynergy.co.in', url: 'https://www.absynergy.co.in/' },
    memoryImage: '/images/experience/Absynergy.jpg',
    memoryCaption: 'ABsynergy Launch · 2026',
    pillars: [
      { icon: 'compass', title: 'Product Discovery & Requirements', body: 'Gathered and analysed client requirements, translated business goals into functional specs, and defined website modules, workflows and PRDs.' },
      { icon: 'loop', title: 'Product Lifecycle & Coordination', body: 'Collaborated across client and developer, defined user workflows, managed iterative feedback and delivered within timeline and scope.' },
      { icon: 'stack', title: 'Technical Research & Stack Decisions', body: 'Evaluated Pixieset, YouTube and Google Drive integrations and architected a lightweight Google Sheets CMS/data workflow for feasibility.' },
      { icon: 'shield', title: 'Brand, QA & Deployment', body: 'Designed the official ABsynergy logo and brand guidelines, ran UAT and functional validation, and supported GitHub, Vercel and Hostinger deployment.' },
    ],
  },
  {
    id: 'techwalnut',
    company: 'TechWalnut Innovations LLP',
    role: 'Product Intern',
    period: 'Aug 2025 — Aug 2026',
    duration: '1 Year',
    memoryImage: '/images/experience/Techwalnut.jpg',
    memoryCaption: 'TechWalnut · 6 Shipped Products',
    products: {
      title: '6 Core Software Products Shipped',
      products: ['Lively Libraries', 'MazaCard', 'MOS', 'ZSI', 'GEV', 'SMI Attendance System'],
    },
    pillars: [
      { icon: 'users', title: 'Product Strategy & UX', body: 'Collaborated with cross-functional teams and clients to map business workflows, uncover usability gaps, and drive UI/UX and screen enhancements.' },
      { icon: 'doc', title: 'Technical Documentation', body: 'Authored PRDs, functional specs, user manuals, FAQs, QA reports and operational guides.' },
      { icon: 'check', title: 'QA, UAT & Edge-Case Validation', body: 'Executed end-to-end functional testing, edge-case validation, defect triage and release coordination.' },
      { icon: 'brush', title: 'Product Operations & Branding', body: 'Supported client onboarding, product configuration, data management, vendor coordination, and marketing and branding collateral.' },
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
    memoryImage: '/images/experience/MCA.jpeg',
    memoryCaption: 'RBU Nagpur · MCA (AI & ML)',
  },
  {
    id: 'bca-dbac',
    degree: 'Bachelor of Computer Application (BCA)',
    institution: 'Dr. Babasaheb Ambedkar College, Deekshabhoomi, Nagpur',
    period: 'Sept 2021 — Apr 2024',
    score: 'CGPA: 8.11 / 10',
    featured: false,
    memoryImage: '/images/experience/BCA.jpg',
    memoryCaption: 'Deekshabhoomi · BCA Grad',
  },
]