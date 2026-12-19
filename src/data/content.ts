// ============================================================
//  ALL SITE TEXT LIVES HERE.
//  To change wording, links or tags, edit this file only.
// ============================================================

export interface HeroTitlePart {
  text: string
  em?: boolean
}

export const content = {
  // Used by the header, the preloader and the particle burst.
  // Keep it UPPERCASE and with exactly one space between first and last name.
  name: 'DHANASHREE NAIK',

  resume: { label: 'Download Resume', href: '/resume.pdf' },

  // Header navigation (href must match a section id on the page)
  nav: [
    { label: 'Work', href: '#work' },
    { label: 'Experience', href: '#experience' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Beyond', href: '#beyond' },
  ],

  hero: {
    badge: 'PRODUCT · UI/UX · AI BUILDER',
    status: 'Open to Product & UI/UX Roles',

    // The title is split in parts so one phrase can be styled (em: true = italic + accent colour).
    title: [
      { text: 'Designing and shipping ' },
      { text: 'AI-powered', em: true },
      { text: ' digital products.' },
    ] as HeroTitlePart[],

    subtitle:
      'Based in India · Bridging product strategy, UI/UX design, and AI/ML to build working products from 0 → 1.',

    tags: [
      'Product Strategy',
      'UI/UX Design',
      'AI / ML Workflows',
      '0 → 1 Prototyping',
    ],

    scrollLabel: 'Scroll to explore',
    scrollTarget: '#about',
  },

  about: {
    eyebrow: '01 / ABOUT ME',
    workedWithLabel: 'WORKED WITH', // ADD THIS LINE

    roles: [
      'Associate Product Manager',
      'UI/UX & Product Designer',
      'AI Product Builder',
      '0-to-1 Execution',
    ],

    paragraph:
      "I'm Dhanashree Naik, a product builder and UI/UX designer who takes ideas from messy problem statements to shipped releases. Across a year-long product internship at TechWalnut, freelance builds, and AI-enabled apps, I've owned PRDs, interface design, UAT, and end-to-end prototyping.",

    personalNote:
      "When I'm not mapping user flows, you'll find me illustrating, writing poetry, or tinkering with new AI tools.",

    highlightWords: 3,
    location: 'Nagpur, Maharashtra, India',
  },

  portrait: {
    src: '/images/portrait.jpg',
    puzzleSrc: '/images/about-me.jpg', // keep 3:4 portrait aspect ratio
    crop: { top: 0, height: 0.8 },
  },
}