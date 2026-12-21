// ============================================================
//  beyondWorkData.ts — "05 / BEYOND WORK" (Bento Collage)
//
//  IMAGE PATHS (stored in public/images/beyond/):
//  - /images/beyond/poetry.jpg
//  - /images/beyond/art.jpeg
//  - /images/beyond/leadership.jpg
//  - /images/beyond/volunteering.jpg
// ============================================================

export interface Activity {
  id: string
  title: string
  role: string
  period: string
  summary: string
  tags: string[]
}

export interface CreativeBrand {
  id: 'saoirse' | 'ndnext'
  name: string
  handle: string
  href: string
  badge: string
  image: string
  palette: string[]
  accent: string
}

export const beyondIntro = {
  eyebrow: '05 / BEYOND WORK',
  headlineTop: 'Beyond the brief:',
  headlineHighlight: 'where creativity & community meet.',
  subtitle: 'Independent creative brands, a published patent, campus leadership, and giving back.',
}

export const creativeVentures = {
  eyebrow: 'CREATIVE VENTURES',
  brands: [
    {
      id: 'saoirse',
      name: 'saoirse aici',
      handle: '@saoirse.aici', // TODO: exact IG handle
      href: 'https://www.instagram.com/ndmused?jplx=aHFlYXIzbWF1bndu', // TODO: exact IG URL
      badge: 'Poetry Brand',
      image: '/images-optimized/beyond/poetry.webp',
      palette: ['#F7E3E8', '#E5989B', '#B56576', '#3B232A'],
      accent: '#E5989B',
    },
    {
      id: 'ndnext',
      name: 'ndnext piece',
      handle: '@ndnextpiece', // TODO: exact IG handle
      href: 'https://www.instagram.com/ndnextpiece?evlk=czl0M3RiYzM1dg==', // TODO: exact IG URL
      badge: 'Art Brand',
      image: '/images-optimized/beyond/art.webp',
      palette: ['#F6F3E7', '#2E5F3E', '#C89D5C', '#1E3A2B'],
      accent: '#76B893',
    },
  ] satisfies CreativeBrand[],
}

export const patent = {
  dossierLabel: 'PUBLISHED PATENT CERTIFICATE',
  status: 'Published — Awaiting Examination',
  office: 'Indian Patent Office',
  title:
    'A System for Wardrobe Digitisation, Outfit Matching, Missing Garment Identification, And Personalised Virtual Try-On Generation',
  meta: [
    { label: 'Type', value: 'Ordinary Application' },
    { label: 'Filed', value: '28 May 2026' },
    {
      label: 'Applicant',
      value: 'Ramdeobaba University, SRCOEM & co-applicants',
    },
  ],
}

export const leadershipCard = {
  eyebrow: 'CAMPUS & ROLES',
  title: 'Leadership & Activities',
  image: '/images-optimized/beyond/leadership.webp',
}

export const volunteeringCard = {
  eyebrow: 'GIVING BACK',
  title: 'Volunteering',
  image: '/images-optimized/beyond/volunteering.webp',
}

export const leadership: Activity[] = [
  {
    id: 'placement-cell',
    title: 'Career Development & Placement Cell — RBU',
    role: 'Coordinator · MCA',
    period: 'Feb 2025 — May 2026',
    summary:
      'Coordinated career and placement initiatives, organised career-focused activities, and worked with students, faculty, and industry professionals.',
    tags: ['Leadership', 'Coordination', 'Communication', 'Report Writing'],
  },
  {
    id: 'backdrop',
    title: 'Backdrop Committee — RBU',
    role: 'Committee Member',
    period: 'Dec 2024 — Feb 2025',
    summary:
      'Led the event backdrop design and branding while coordinating the creative team to ensure seamless execution.',
    tags: ['Creative Direction', 'Brand Development', 'Team Coordination', 'Leadership'],
  },
  {
    id: 'edc',
    title: 'Entrepreneurship Development Cell — Dr. Ambedkar College, Nagpur',
    role: 'Coordinator',
    period: 'Sept 2021 — Apr 2022',
    summary:
      'Coordinated entrepreneurship initiatives, organised events, encouraged student participation, and supported innovation-focused activities.',
    tags: ['Leadership', 'Event Management', 'Team Coordination', 'Entrepreneurship'],
  },
]

export const volunteering: Activity[] = [
  {
    id: 'elmtrix',
    title: 'Elmtrix Technical Club',
    role: 'Technical Club Member · Dr. Ambedkar College',
    period: 'Sept 2021 — Apr 2024',
    summary:
      'Contributed to a technology-focused student community that worked to make technology and related skills more accessible to students.',
    tags: ['Technology', 'Community', 'Collaboration', 'Learning'],
  },
  {
    id: 'feeding-nation',
    title: 'Feeding Nation',
    role: 'Volunteer · Dr. Ambedkar College',
    period: 'Sept 2021 — Apr 2024',
    summary:
      'Participated in community initiatives including the distribution of blankets to people in need, contributing to activities focused on social responsibility and community support.',
    tags: ['Community Service', 'Empathy', 'Social Responsibility'],
  },
]