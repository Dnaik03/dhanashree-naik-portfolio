// ============================================================
//  beyondWorkData.ts — everything in the "05 / BEYOND WORK" section
//
//  HOW TO EDIT
//  - Change any text below. Add an activity by copying one block into its array
//    (the crate gets one mini card per entry automatically).
//  - DEFAULT_CRATE decides which crate is open when the page loads.
// ============================================================
export type BeyondCrateId = 'volunteering' | 'leadership' | 'patent' | 'creative'

export interface Activity {
  id: string
  title: string
  role: string
  period: string
  summary: string
  tags: string[]
}

export const DEFAULT_CRATE: BeyondCrateId = 'volunteering' // or 'patent'

export const beyondIntro = {
  eyebrow: '05 / BEYOND WORK',
  subtitle: 'Leadership, community impact, intellectual property, and creative pursuits.',
}

// ---------- The four crates ----------
export const beyondCrates: {
  id: BeyondCrateId
  number: string
  title: string
  subtitle: string
  glow: string // rim-light colour when the lid opens
  cardColors: string[] // colours of the mini cards inside
}[] = [
  { id: 'volunteering', number: '01', title: 'Volunteering', subtitle: 'Community & Tech Access', glow: '#2FA37A', cardColors: ['#1f6b50', '#d8c7a6'] },
  { id: 'leadership', number: '02', title: 'Leadership & Activities', subtitle: 'Campus & Placement Roles', glow: '#5B7FD6', cardColors: ['#2f4a9a', '#d8c7a6', '#5a4a3a'] },
  { id: 'patent', number: '03', title: 'Published Patent', subtitle: 'Indian Patent Office · AI VTO', glow: '#C89D5C', cardColors: ['#d8c7a6'] },
  { id: 'creative', number: '04', title: 'Creative Venture', subtitle: 'Coming Soon', glow: '#8B6FD6', cardColors: ['#5b4a9a'] },
]

// ---------- Crate 01: Volunteering ----------
export const volunteering: Activity[] = [
  {
    id: 'elmtrix',
    title: 'Elmtrix Technical Club',
    role: 'Technical Club Member · Dr. Ambedkar College',
    period: 'Sept 2021 — Apr 2024',
    summary: 'Contributed to a technology-focused student community that worked to make technology and related skills more accessible to students.',
    tags: ['Technology', 'Community', 'Collaboration', 'Learning'],
  },
  {
    id: 'feeding-nation',
    title: 'Feeding Nation',
    role: 'Volunteer · Dr. Ambedkar College',
    period: 'Sept 2021 — Apr 2024',
    summary: 'Participated in community initiatives including the distribution of blankets to people in need, contributing to activities focused on social responsibility and community support.',
    tags: ['Community Service', 'Empathy', 'Social Responsibility'],
  },
]

// ---------- Crate 02: Leadership & Activities ----------
export const leadership: Activity[] = [
  {
    id: 'placement-cell',
    title: 'Career Development & Placement Cell — RBU',
    role: 'Coordinator · MCA',
    period: 'Feb 2025 — May 2026',
    summary: 'Coordinated career and placement initiatives, organised career-focused activities, and worked with students, faculty, and industry professionals.',
    tags: ['Leadership', 'Coordination', 'Communication', 'Report Writing'],
  },
  {
    id: 'backdrop',
    title: 'Backdrop Committee — RBU',
    role: 'Committee Member',
    period: 'Dec 2024 — Feb 2025',
    summary: 'Led the event backdrop design and branding while coordinating the creative team to ensure seamless execution.',
    tags: ['Creative Direction', 'Brand Development', 'Team Coordination', 'Leadership'],
  },
  {
    id: 'edc',
    title: 'Entrepreneurship Development Cell — Dr. Ambedkar College, Nagpur',
    role: 'Coordinator',
    period: 'Sept 2021 — Apr 2022',
    summary: 'Coordinated entrepreneurship initiatives, organised events, encouraged student participation, and supported innovation-focused activities.',
    tags: ['Leadership', 'Event Management', 'Team Coordination', 'Entrepreneurship'],
  },
]

// ---------- Crate 03: Published Patent ----------
export const patent = {
  dossierLabel: 'Intellectual Property Dossier',
  status: 'Published — Awaiting Examination',
  office: 'Indian Patent Office',
  title: 'A System for Wardrobe Digitisation, Outfit Matching, Missing Garment Identification, And Personalised Virtual Try-On Generation',
  meta: [
    { label: 'Application Type', value: 'Ordinary Application' },
    { label: 'Date of Filing', value: '28 May 2026' },
    { label: 'Applicant', value: 'Ramdeobaba University, Shri Ramdeobaba College of Engineering and Management, and co-applicants' },
  ],
}

// ---------- Crate 04: Creative Venture ----------
export const creativeVenture = {
  badge: 'COMING SOON',
  title: 'Creative Venture — Launching Soon',
  subtitle: 'An upcoming intersection of design, storytelling, and visual craft. Stay tuned.',
  link: { label: 'Follow Updates / Get in Touch ↓', href: '#contact' },
}
