// ============================================================
//  ALL SITE TEXT LIVES HERE.
//  To change wording, links or tags, edit this file only.
// ============================================================

export const content = {
  // Used by the header, the preloader and the particle burst.
  // Keep it UPPERCASE and with exactly one space between first and last name.
  name: 'DHANASHREE NAIK',

  resume: { label: 'Download Resume', href: '/resume.pdf' },

  // Header navigation (href must match a section id on the page)
  nav: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Beyond', href: '#beyond' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    badge: 'PRODUCT BUILDER & DESIGNER',
    status: 'Available for Opportunities',

    // The title is split in parts so one phrase can be styled (em: true = italic + accent colour).
    title: [
      { text: 'Crafting intuitive products at the ' },
      { text: 'intersection', em: true },
      { text: ' of product strategy, UI/UX, and AI/ML systems.' },
    ],

    subtitle:
      'Based in India • Crafting experiences that bridge user empathy, business metrics, and technical execution.',

    tags: ['Product Management', 'UI/UX Design', 'AI / ML Products', 'Technical Prototyping'],

    scrollLabel: 'Scroll to explore',
    scrollTarget: '#about',
  },

  about: {
    eyebrow: '01 / ABOUT ME',

    // The big headline is written directly in About.tsx (it has one highlighted phrase).
    // Role keywords shown under it:
    roles: ['Product Associate', 'Associate Product Manager', 'Product Operations', 'Product Designer', 'UI/UX', 'UAT'],

    // Scroll-scrubbed paragraph (words fade in as you scroll)
    paragraph:
      "I'm Dhanashree Naik, a product builder and designer who owns the journey from requirement to release. Across a year-long product internship at TechWalnut, two freelance builds and my own AI-enabled app, I've written PRDs, designed screens, run UAT and shipped, bridging product strategy, intuitive UI/UX and AI/ML.",
    highlightWords: 3, // how many words at the start are drawn in the amber accent colour

    // Stats. Projects is calculated automatically from projectsData.ts.
    // TODO: replace the two '00' values with your real numbers.
    stats: {
      skills: '24+', // count of skills listed in your internship summary
      certifications: '00', // TODO: your number of certifications
      designs: '00', // TODO: your number of designs / mockups made (logos, standee, flyers, screens...)
    },

    location: 'Nagpur, Maharashtra, India',
    workedWithLabel: 'WORKED WITH',
  },

  // Put your photo at public/images/portrait.jpg (served from /images/portrait.jpg)
  portrait: {
    src: '/images/portrait.jpg',
    // The real photo for the About-section jigsaw puzzle:
    puzzleSrc: '/images/about-me.jpg', // keep it 3:4 (portrait)
    // Which part of the photo becomes the particle portrait (fractions of image height).
    // top: 0, height: 0.8 = from the top of the photo down to about the chest.
    crop: { top: 0, height: 0.8 },
  },
}
