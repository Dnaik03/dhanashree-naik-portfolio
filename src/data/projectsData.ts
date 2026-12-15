// ============================================================
//  projectsData.ts — ALL project + case-study content
//
//  HOW TO EDIT
//  1. Find your project below and change the text in quotes.
//  2. Add screenshots to /public/images/projects/ and point to them:
//       imageUrl: '/images/projects/lively-libraries.png'   (card preview, 16:10)
//       finalDesign.screens: ['/images/projects/ll-1.png', ...]
//       outcome.mockup: '/images/projects/ll-mockup.png'
//     Until you do, clean placeholder frames are shown.
//  3. finalDesign.liveUrl → shows the "View Live Project ↗" button (leave out if none).
//     links → extra pill buttons (Website, Instagram, Play Store, GitHub ...).
//  To add a project: copy one block, give it a new unique `slug`.
//  The crates, cards and About stats update automatically.
// ============================================================

export type CategoryId = 'internship' | 'freelance' | 'personal'

// The four crates. 'design' has no case studies: it opens the Visual & Brand Design showcase instead.
export type CrateId = CategoryId | 'design'

export interface Category {
  id: CrateId
  number: string
  title: string
  subtitle: string
}

export interface Insight {
  title: string
  body: string
}

export interface ProcessStep {
  phase: string
  title: string
  body: string
}

export type ScreenItem =
  | string
  | {
    src: string
    label: string
    type?: 'web' | 'mobile'
  }

export interface Project {
  slug: string // used in the URL: ?case=slug
  category: CategoryId
  title: string
  tagline: string // one-line value proposition
  description: string // 2 lines shown on the card
  year: string
  company: string // shown on the card
  color: string // signature card colour
  skills: string[]
  tools: string[]
  imageUrl?: string // card preview screenshot (e.g. '/images/projects/lively-libraries.png') — shown in a 16:10 frame
  mobileImages?: string[] //// dual mobile screenshots for mobile app cards (e.g. ['/images/bss/screen-1.png', '/images/bss/screen-2.png'])
  liveUrl?: string // optional live website URL shown as a button on the main project card
  role: string
  status: string
  links: { label: string; url: string }[]
  keywords: string[]
  stack?: { category: string; tech: string; purpose?: string }[]
  meta: { team: string; timeline: string; platform: string; company: string }
  insights: Insight[]
  problem: { statement: string; painPoints: string[] }
  solution: { summary: string; points: string[] }
  considerations: Insight[]
  process: ProcessStep[]
  finalDesign: { caption: string; screens: ScreenItem[]; liveUrl?: string }
  outcome: {
    summary: string
    metrics: { value: string; label: string }[]
    mockup?: string
    hardwareCard?: boolean
    cardAvatar?: string
    qrImage?: string
  }
}

export const categories: Category[] = [
  { id: 'freelance', number: '01', title: 'Freelancing Projects', subtitle: 'Client & Web Delivery' },
  { id: 'personal', number: '02', title: 'Personal Projects', subtitle: 'AI / ML & Product Builds' },
  { id: 'design', number: '03', title: 'Visual & Brand Design', subtitle: 'Mockups, Branding & Print' },
  { id: 'internship', number: '04', title: 'Internship Projects', subtitle: '06 Product & UX Case Studies' },
]

export const categoryLabel: Record<CategoryId, string> = {
  internship: 'Internship',
  freelance: 'Freelance',
  personal: 'Personal',
}

// ---------- Signature card colours ----------
const COBALT = '#1F3FA6'
const EMERALD = '#14573F'
const STEEL = '#3B4A5C'
const TERRACOTTA = '#B4533A'
const PLUM = '#4A2250'
const MIDNIGHT = '#16294A'

// Shared by all six internship projects
const INTERN = { team: 'TechWalnut product & development team', timeline: 'Aug 2025 – Aug 2026', company: 'TechWalnut Innovations LLP' }
const DONE = 'Internship contribution completed'

export const projects: Project[] = [
  // ================= INTERNSHIP PROJECTS (6) =================
  {
    slug: 'lively-libraries',
    category: 'internship',
    title: 'Lively Libraries (LiLi)',
    tagline: 'A dual-platform library management solution that digitises cataloguing, circulation and membership through QR-based book mapping.',
    description: 'Web + mobile platform for small home libraries. I supported product ownership, PRDs, ERDs and mobile screen design.',
    year: '2025',
    company: 'TechWalnut',
    color: COBALT,
    skills: ['Product Ownership', 'Mobile UI Design', 'Workflow UX'],
    tools: ['PRD & ERD', 'Dual-QR Workflow', 'Web + Mobile'],
    imageUrl: '/images/lili/lili.webp',
    liveUrl: 'https://lily.techwalnut.co.in/',
    role: 'Product Ownership Support · Product Operations · Requirement Analysis · Client Coordination · UI/UX Evaluation',
    status: DONE,
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/thelivelylibraries' },
    ],
    keywords: ['Product Ownership', 'Product Operations', 'Requirement Analysis', 'ERD', 'Workflow Analysis', 'QR Technology', 'Mobile & Web', 'Client Management', 'User Experience', 'Product Improvement'],
    meta: { ...INTERN, platform: 'Web + Mobile' },
    insights: [
      { title: 'The dual-QR flow was the friction point', body: 'Book onboarding, mapping and identification showed the most confusion, and the clearest chance to simplify operations.' },
      { title: 'Client feedback set the direction', body: 'Continuous conversations with the library client surfaced critical usability, workflow and feature gaps.' },
      { title: 'Small libraries need simple circulation', body: 'Cataloguing, search, availability, issue/return and members had to work without enterprise complexity.' },
    ],
    problem: {
      statement: 'Small home libraries needed a simple way to manage physical book collections and daily operations. Lively Libraries pairs a web app for administration with a mobile app for book identification, issue/return and mapping, linked by a dual-QR workflow that ties each physical copy to its digital record.',
      painPoints: ['Physical books not linked to digital records', 'Confusing book onboarding, mapping and identification', 'Gaps in categorisation, search and availability tracking'],
    },
    solution: {
      summary: 'I took progressive ownership of requirements and client coordination, turning operational needs into structured features, workflows and screens.',
      points: [
        'Wrote product requirement documents covering features, workflows, interactions and business rules',
        'Designed ERDs to map data relationships and support requirement understanding',
        'Designed mobile screens and special screens, and improved the user experience',
        'Analysed dual-QR onboarding, mapping and identification to find where users got confused',
        'Evaluated categorisation, search, availability, issue/return and member management',
        'Documented usability and functional improvements from client feedback',
      ],
    },
    considerations: [
      { title: 'Dual-QR complexity', body: 'Every physical copy had to stay reliably linked to its digital record while keeping onboarding simple.' },
      { title: 'Two platforms, one workflow', body: 'Admin tasks on web and operational tasks on mobile needed to feel like one system.' },
      { title: 'Client-driven scope', body: 'Feedback was triaged with the development team so improvements stayed practical.' },
    ],
    process: [
      { phase: '01', title: 'Understand', body: 'Worked directly with the library client and analysed the existing product workflows.' },
      { phase: '02', title: 'Document', body: 'PRDs and ERDs defining features, business rules and data relationships.' },
      { phase: '03', title: 'Design & Improve', body: 'Mobile screens, usability evaluation and improvement requirements for the developers.' },
    ],
    finalDesign: {
      caption: 'Web platform & mobile app screens for cataloguing, dual-QR mapping, and circulation',
      screens: [
        { src: '/images/lili/lili-1.webp', label: 'Dual-QR Book Mapping', type: 'mobile' },
        { src: '/images/lili/lili-2.webp', label: 'Mobile Library Catalogue', type: 'mobile' },
        { src: '/images/lili/lili-3.webp', label: 'Issue & Return Circulation', type: 'mobile' },
        { src: '/images/lili/lili-4.webp', label: 'Member Profile & Active Loans', type: 'mobile' },
        { src: '/images/lili/lili-5.webp', label: 'Library Admin Dashboard', type: 'web' },
        { src: '/images/lili/lili-6.webp', label: 'Book Cataloguing & QR Grid', type: 'web' },
        { src: '/images/lili/lili-7.webp', label: 'Circulation & Loan Logs', type: 'web' },
        { src: '/images/lili/lili-8.webp', label: 'Member Directory & History', type: 'web' },
      ],
      liveUrl: 'https://lily.techwalnut.co.in/',
    },
    outcome: {
      summary: 'Built a structured understanding of product requirements, data relationships, operational workflows and customer expectations. Continuous client interaction exposed critical usability, workflow and feature gaps, giving the team a clearer product improvement direction.',
      metrics: [
        { value: '2', label: 'Platforms: web + mobile' },
        { value: 'Dual-QR', label: 'Physical-to-digital book mapping' },
        { value: 'PRD + ERD', label: 'Core documentation delivered' },
      ],
      mockup: '/images/lili/lili.webp',
    },
  },
  {
    slug: 'mazacard',
    category: 'internship',
    title: 'Mazacard',
    tagline: 'A smart digital visiting card that combines physical NFC and QR cards with customisable online profiles.',
    description: 'Product operations, card design, NFC/QR mapping and vendor coordination for a physical-digital networking product.',
    year: '2025',
    company: 'TechWalnut',
    color: MIDNIGHT,
    skills: ['Product Operations', 'Brand & Card Design', 'Profile UX'],
    tools: ['NFC / QR', 'Packaging Design', 'Vendor Management'],
    imageUrl: '/images/mazacard/mazacard.webp',
    liveUrl: 'https://mazacard.com/',
    role: 'Product UAT · Product Operations · Design Support · Product Improvement · Vendor Coordination · Stakeholder Communication',
    status: DONE,
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/mazacard' },
    ],
    keywords: ['Product Operations', 'NFC Technology', 'QR Technology', 'Digital Identity', 'Product Design', 'UI/UX', 'Vendor Management', 'Branding', 'Packaging Design', 'Operational Workflows', 'Product Improvement'],
    meta: { ...INTERN, platform: 'Web + Mobile + NFC/QR card' },
    insights: [
      { title: 'Tap counts alone say little', body: 'Dashboards needed to go beyond basic tap counts and account for repeated taps, QR scans and contact-saving behaviour.' },
      { title: 'Essential details should work offline', body: 'Contact information needed to stay accessible even with weak connectivity.' },
      { title: 'One person, several identities', body: 'Separate profiles for networking, freelancing and personal interests needed clear fields and organised social links.' },
    ],
    problem: {
      statement: 'Mazacard pairs physical NFC and QR cards with personalised digital profiles, so people can share contact details with a tap or a scan. Behind that simple experience sat manual card creation, NFC/QR mapping, manufacturing and order fulfilment.',
      painPoints: ['Card creation and configuration done manually, one customer at a time', 'Limited engagement insight beyond tap counts', 'Hard-to-organise profile fields and social links'],
    },
    solution: {
      summary: 'I supported the product end to end, from card design and configuration to vendors, packaging and fulfilment, while suggesting improvements to the digital experience.',
      points: [
        'Designed a visiting card template and explored bulk card design and production',
        'Created and configured customer cards and mapped NFC and QR codes to digital profiles',
        'Suggested better profile fields and organisation of multiple social links',
        'Shaped the experience of multiple-profile management and customisation',
        'Coordinated external vendors for manufacturing, branding, packaging and delivery',
        'Contributed packaging elements: FAQ cards, stickers and branded inserts',
      ],
    },
    considerations: [
      { title: 'Physical and digital together', body: 'Printing, NFC/QR mapping and profile setup all had to line up before a card shipped.' },
      { title: 'Measuring real engagement', body: 'Repeated taps, QR scans and saved contacts each needed different treatment in analytics.' },
      { title: 'Vendor dependency', body: 'Manufacturing, packaging and delivery timelines depended on external vendors.' },
    ],
    process: [
      { phase: '01', title: 'Configure', body: 'Profile setup, card creation and NFC/QR mapping for each customer.' },
      { phase: '02', title: 'Design & Package', body: 'Card template, packaging inserts and vendor coordination.' },
      { phase: '03', title: 'Improve', body: 'Analytics, engagement tracking and offline accessibility suggestions.' },
    ],
    finalDesign: {
      caption: 'Card template, profile screens and packaging elements',
      screens: [
        { src: '/images/mazacard/mazacard-1.webp', label: 'Digital Profile & Social Links', type: 'mobile' },
        { src: '/images/mazacard/mazacard-2.webp', label: 'Multi-Identity Profile Switcher', type: 'mobile' },
        { src: '/images/mazacard/mazacard-3.webp', label: 'NFC Tap & QR Instant Share', type: 'mobile' },
        { src: '/images/mazacard/mazacard-4.webp', label: 'Offline Contact Card View', type: 'mobile' },
        { src: '/images/mazacard/mazacard-5.webp', label: 'Card Template & Design Studio', type: 'web' },
        { src: '/images/mazacard/mazacard-6.webp', label: 'NFC & QR Profile Mapping', type: 'web' },
        { src: '/images/mazacard/mazacard-7.webp', label: 'Tap & Scan Engagement Analytics', type: 'web' },
        { src: '/images/mazacard/mazacard-8.webp', label: 'Card Orders, Packaging & Fulfilment', type: 'web' },
      ],
      liveUrl: 'https://mazacard.com/',
    },
    outcome: {
      summary: 'Contributed to the product experience, operational delivery and visual identity of a physical-digital networking product, covering card design, personalisation, NFC/QR mapping, packaging and fulfilment. Also identified opportunities to improve customer insights, engagement measurement and profile management.',
      metrics: [
        { value: 'NFC + QR', label: 'Physical-to-digital mapping' },
        { value: 'Multi-profile', label: 'Separate identities per user' },
        { value: 'End to end', label: 'Design, vendors and fulfilment' },
      ],
      hardwareCard: true,
      cardAvatar: '/images/mazacard/avatar.jpeg',
      qrImage: '/images/mazacard/mazacard-qr.png',
    },
  },
  {
    slug: 'mos',
    category: 'internship',
    title: 'MOS (Manufacturing of Softwares)',
    tagline: 'A structured platform that standardises, documents, reviews and manages software development from requirements to deployment.',
    description: 'Product testing, UAT and product thinking for a software lifecycle platform, in its first development phase.',
    year: '2025',
    company: 'TechWalnut',
    color: EMERALD,
    skills: ['Functional QA & UAT', 'Workflow Validation', 'Brand Logo Design'],
    tools: ['n8n', 'Excel Upload', 'Role-Based Access'],
    imageUrl: '/images/mos/mos-0.webp',
    liveUrl: 'https://eap.techwalnut.co.in/',
    role: 'Product Testing · User Acceptance Testing · Product Thinking · Quality Assurance · Documentation · Configuration',
    status: 'Internship contribution completed · Phase 1 during my engagement',
    links: [],
    keywords: ['Software Lifecycle Management', 'Functional Testing', 'Quality Assurance', 'UAT', 'Role-Based Access Control', 'Workflow Validation', 'Excel Integration', 'Bug Reporting', 'Documentation', 'n8n'],
    meta: { ...INTERN, platform: 'Web' },
    insights: [
      { title: 'Spreadsheets fragmented the documentation', body: 'MOS replaces scattered spreadsheet documentation with one stage-wise, reviewable workflow.' },
      { title: 'Roles were the main friction', body: 'Usability issues clustered around role permissions, navigation, review processes and workflow dependencies.' },
      { title: 'Test like each role', body: 'Walking the workflows as different software-development roles exposed gaps a single-user pass would miss.' },
    ],
    problem: {
      statement: 'MOS is an enterprise-oriented platform that standardises software documentation and lifecycle management, from requirement gathering to deployment. Each stage has data entry and review, and work only moves forward after role-based approval.',
      painPoints: ['Documentation scattered across spreadsheets', 'No consistent review and approval flow between stages', 'Unclear access and ownership by role'],
    },
    solution: {
      summary: 'As product tester and UAT lead during Phase 1, I validated the platform stage by stage and helped make it understandable and ready to operate.',
      points: [
        'Functional testing across modules: Requirement Gathering, SAD, HLD, ERD, Database Design, User Screens, Development, Testing, Deployment and Release',
        'Validated data entry, Excel uploads, review workflows, approvals and stage progression',
        'Tested role-based access and project assignment configurations',
        'Ran end-to-end UAT and coordinated with other testers',
        'Prepared FAQs, management reference documents and contextual help content',
        'Configured role-based section visibility and designed the product logo',
      ],
    },
    considerations: [
      { title: 'Stage gating', body: 'Approvals decide whether work moves forward, so every review path needed to be airtight.' },
      { title: 'Two input modes', body: 'Users could upload structured Excel files or type data manually; both had to behave the same.' },
      { title: 'Testing alongside development', body: 'Bugs and missing functionality were found while the product was still being built.' },
    ],
    process: [
      { phase: '01', title: 'Test', body: 'Module-by-module functional testing alongside development, including edge cases.' },
      { phase: '02', title: 'Validate', body: 'Role-based access, review workflows, approvals and end-to-end UAT.' },
      { phase: '03', title: 'Document & Support', body: 'FAQs, contextual help, configuration, deployment coordination and the product logo.' },
    ],
    finalDesign: {
      caption: 'Stage workflows, review screens and product logo',
      screens: [
        '/images/mos/mos-1.webp',
        '/images/mos/mos-2.webp',
        '/images/mos/mos-3.webp',
        '/images/mos/mos-4.webp',
      ],
      liveUrl: 'https://eap.techwalnut.co.in/',
    },
    outcome: {
      summary: 'Contributed to quality assurance and validation of the first development phase by identifying functional gaps, validating workflows and recommending improvements to role-based access, review mechanisms and usability. Also helped establish the documentation and configuration needed for testing and operational readiness.',
      metrics: [
        { value: 'Phase 1', label: 'QA and validation completed' },
        { value: 'Role-based', label: 'Access and approvals validated' },
        { value: 'FAQs + Help', label: 'Supporting documentation created' },
      ],
      mockup: '/images/mos/mos.webp',
    },
  },
  {
    slug: 'zsi',
    category: 'internship',
    title: 'ZSI (Zoological Survey of India)',
    tagline: 'A QR-enabled digital museum guide that brings the biodiversity of the Andaman & Nicobar Islands to visitors, with text, images and audio.',
    description: 'Product operations, content management, testing and branding for a digital specimen information platform.',
    year: '2025',
    company: 'TechWalnut',
    color: TERRACOTTA,
    skills: ['Product Operations', 'Visitor Experience UX', 'Print & Brand Design'],
    tools: ['QR Technology', 'Multilingual Content', 'Web + Android'],
    imageUrl: '/images/zsi/zsi-0.webp',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.techwalnut.tw_zsi_mobile_app',
    role: 'Product Operations · Testing Support · Content Management · Branding & Design',
    status: `${DONE} · Project engagement concluded`,
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/zoologicalsurvey_1916' },
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.techwalnut.tw_zsi_mobile_app' },
    ],
    keywords: ['Product Operations', 'Digital Content Management', 'QR Technology', 'Web & Mobile', 'Multilingual Content', 'Functional Testing', 'User Experience', 'Branding & Graphic Design', 'Visitor Engagement'],
    meta: { ...INTERN, platform: 'Web + Android' },
    insights: [
      { title: 'Manual card creation does not scale', body: 'Creating large volumes of specimen information cards by hand was the biggest operational challenge.' },
      { title: 'Small specimens can share a QR', body: 'One QR code can open several grouped information cards, which suits small or related specimens.' },
      { title: 'Images, audio and two languages', body: 'Rich, bilingual cards make a museum visit more engaging for visitors of all ages.' },
    ],
    problem: {
      statement: 'The Zoological Survey of India wanted a digital way to present specimens at its Andaman and Nicobar Regional Centre. A web app creates and manages specimen information cards, and a mobile app lets visitors scan QR codes to read and listen to each specimen\'s story.',
      painPoints: ['Large volumes of specimens to document', 'Physical displays with limited visitor-facing information', 'Content needed in two languages with images and audio'],
    },
    solution: {
      summary: 'I supported the content, testing and branding that turned the platform into a polished visitor experience.',
      points: [
        'Created and managed digital specimen information cards',
        'Entered and organised text, images and multilingual content',
        'Tested QR-based information retrieval and grouped data-card workflows',
        'Evaluated the visitor experience and suggested ways to make content more engaging',
        'Designed the official project standee and visitor-facing branding',
        'Gave feedback on ER Vision, an AR concept linking printed images to video timestamps',
      ],
    },
    considerations: [
      { title: 'Bilingual content', body: 'Each card carries text, images and audio in two languages.' },
      { title: 'Grouped cards', body: 'Several information cards can attach to one QR code for small or related specimens.' },
      { title: 'Exploratory AR', body: 'ER Vision was a concept that connects printed images with video content at specific timestamps.' },
    ],
    process: [
      { phase: '01', title: 'Create content', body: 'Specimen cards with text, images and multilingual audio.' },
      { phase: '02', title: 'Test', body: 'QR retrieval and grouped data-card workflows on web and mobile.' },
      { phase: '03', title: 'Brand', body: 'Visitor-facing branding and the official standee for the ZSI location.' },
    ],
    finalDesign: {
      caption: 'Specimen cards, QR experience and the project standee',
      screens: [
        { src: '/images/zsi/zsi-1.jpeg', label: 'QR Scan & Specimen Discovery', type: 'mobile' },
        { src: '/images/zsi/zsi-2.jpeg', label: 'Bilingual Specimen Details & Audio', type: 'mobile' },
        { src: '/images/zsi/zsi-3.jpeg', label: 'gallery', type: 'mobile' },
        { src: '/images/zsi/zsi-4.jpeg', label: 'scientist', type: 'mobile' },
        { src: '/images/zsi/zsi-5.webp', label: 'Museum Admin Overview Dashboard', type: 'web' },
        { src: '/images/zsi/zsi-6.webp', label: 'Specimen Data Cards & Audio Table', type: 'web' },
        { src: '/images/zsi/zsi-7.webp', label: 'Scientists Directory & Entries', type: 'web' },
        { src: '/images/zsi/zsi-8.webp', label: 'Activities Gallery Management', type: 'web' },
      ],
      liveUrl: 'https://zsi-test.techwalnut.co.in/',
    },
    outcome: {
      summary: 'Supported the preparation of digital specimen content, product testing and visitor-facing branding. Contributed to the operational setup and presentation of a QR-enabled information experience for zoological specimens.',
      metrics: [
        { value: '2', label: 'Languages per information card' },
        { value: 'Text · Image · Audio', label: 'Content in every card' },
        { value: 'Web + Android', label: 'Admin tool and visitor app' },
      ],
      mockup: '/images/zsi/zsi.mp4',
    },
  },
  {
    slug: 'gev',
    category: 'internship',
    title: 'GEV (Green Edge Ventures)',
    tagline: 'An industrial production monitoring and inventory solution that links manufacturing workflows, workforce operations and live machine data.',
    description: 'Product analysis, QA, UAT and user documentation for a toothbrush manufacturer\'s production management system.',
    year: '2025',
    company: 'TechWalnut',
    color: STEEL,
    skills: ['Workflow Analysis', 'End-to-End UAT', 'Product Documentation'],
    tools: ['IoT / MODBUS', 'Live Dashboards', 'User Manual'],
    imageUrl: '/images/gev/gev-0.webp',
    liveUrl: 'https://www.greenedgeventures.net/',
    role: 'Product Analysis · Quality Assurance · UAT · User Documentation · Branding Support',
    status: `${DONE} · Project engagement concluded`,
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/greenedgeventures' },
    ],
    keywords: ['Industrial Software', 'Manufacturing Operations', 'Inventory Management', 'Production Monitoring', 'Work Order Management', 'IoT Integration', 'MODBUS', 'Functional Testing', 'UAT', 'User Documentation', 'Role-Based Access'],
    meta: { ...INTERN, platform: 'Web + industrial hardware' },
    insights: [
      { title: 'Manufacturing runs on roles and shifts', body: 'Machines, departments, teams and shifts each shaped what administrators and team leaders needed to see.' },
      { title: 'Hardware changes how you test', body: 'IO and MODBUS nodes feed real-time data, so defects could sit in the software or in the integration.' },
      { title: 'Documentation is part of the product', body: 'A full user manual was needed for operators to adopt the system with confidence.' },
    ],
    problem: {
      statement: 'Green Edge Ventures, a toothbrush manufacturer, ran production across many machines, departments, teams and shifts. The goal was to digitise work orders, production monitoring, machine tracking and inventory in one web app, connected to hardware nodes that stream machine activity into dashboards.',
      painPoints: ['Manual tracking of work orders and production', 'No real-time view of machine activity', 'Different roles needing different views and access'],
    },
    solution: {
      summary: 'I analysed the manufacturing workflows end to end, then tested, documented and coordinated fixes so the system was ready for operators.',
      points: [
        'Studied manufacturing processes, inventory workflows and production management requirements',
        'Learned work orders, production tracking, machine operations, shifts and department responsibilities',
        'Explored modules, configurations, dashboards and the hardware-integrated data flow',
        'Ran functional testing, edge-case validation and UAT across production and inventory workflows',
        'Documented bugs, inconsistencies and usability issues for internal teams',
        'Wrote a comprehensive user manual and supported branding and visual documentation',
      ],
    },
    considerations: [
      { title: 'Hardware integration', body: 'IO Nodes and MODBUS Nodes connect to production sensors, adding a layer beyond the web app.' },
      { title: 'Role-based access', body: 'Administrators, team leaders and other users each needed a tailored experience.' },
      { title: 'Real-time accuracy', body: 'Dashboards had to reflect machine activity reliably.' },
    ],
    process: [
      { phase: '01', title: 'Analyse', body: 'Manufacturing workflows, roles and the hardware data flow.' },
      { phase: '02', title: 'Test & UAT', body: 'Functional testing, edge cases and user acceptance across modules.' },
      { phase: '03', title: 'Document', body: 'Defect reports, coordination with internal teams and the user manual.' },
    ],
    finalDesign: {
      caption: 'Production dashboards, work orders and the user manual',
      screens: [
        '/images/gev/gev-1.webp',
        '/images/gev/gev-2.webp',
        '/images/gev/gev-3.webp',
        '/images/gev/gev-4.webp',
      ],
      liveUrl: 'https://www.greenedgeventures.net/',
    },
    outcome: {
      summary: 'Contributed to product validation and operational readiness by documenting workflows, identifying functional and usability issues, supporting UAT and creating user documentation for an industrial production monitoring solution.',
      metrics: [
        { value: 'IoT', label: 'IO and MODBUS hardware nodes' },
        { value: 'Real-time', label: 'Production dashboards' },
        { value: 'User manual', label: 'Complete documentation delivered' },
      ],
      mockup: '/images/gev/gev.webp',
    },
  },
  {
    slug: 'smi-attendance',
    category: 'internship',
    title: 'SMI Attendance System',
    tagline: 'A mobile and web workforce solution that digitises construction-site attendance, allocation, leave management and reporting.',
    description: 'Product operations, functional testing and UAT for attendance with selfie, location and team verification.',
    year: '2026',
    company: 'TechWalnut',
    color: PLUM,
    skills: ['Field Workflow UX', 'Product Operations', 'Functional QA & UAT'],
    tools: ['Geolocation', 'Selfie Verification', 'Mobile + Web'],
    imageUrl: '/images/smi/smi-0.webp',
    role: 'Product Operations · Functional Testing · UAT · Product Improvement · Client Coordination',
    status: `${DONE} · Project engagement concluded`,
    links: [],
    keywords: ['Workforce Management', 'Attendance Management', 'Construction Technology', 'Geolocation', 'Selfie Verification', 'Team Attendance', 'Role-Based Access', 'Workflow Analysis', 'Functional Testing', 'UAT', 'QA Reporting', 'Client Coordination'],
    meta: { ...INTERN, platform: 'Mobile + Web' },
    insights: [
      { title: 'Manual attendance breaks across sites', body: 'A construction company with several distributed sites needs attendance that is fast, verifiable and reportable.' },
      { title: 'Team attendance saves supervisors time', body: 'A single group photograph lets a supervisor record attendance for many workers at once.' },
      { title: 'Verification builds trust', body: 'Selfie and location checks validate individual attendance without slowing workers down.' },
    ],
    problem: {
      statement: 'Built for a construction company running multiple projects and sites, the SMI Attendance System digitises attendance, employee allocation, leave management and reporting. A mobile app serves workers and supervisors, and a web app serves administrators.',
      painPoints: ['Manual attendance across distributed work sites', 'Complex employee-to-project allocation and approvals', 'Limited visibility into attendance and leave reporting'],
    },
    solution: {
      summary: 'I studied the manual process, configured the system with realistic data and validated every workflow through testing and UAT.',
      points: [
        'Studied construction-site operations and the existing manual attendance process',
        'Mapped workflows across mobile and web: allocation, site mapping, submission and approval',
        'Configured users, roles, project and site setup, and sample operational records',
        'Tested individual and team attendance with selfie and location validation',
        'Tested leave management, late-punch requests and employee-to-site mapping approvals',
        'Reported bugs, suggested improvements and delivered the final QA report',
      ],
    },
    considerations: [
      { title: 'Location and selfie validation', body: 'Attendance had to be quick for workers but trustworthy for administrators.' },
      { title: 'Multiple roles', body: 'Workers, supervisors and administrators each needed different capabilities.' },
      { title: 'Approval workflows', body: 'Attendance and mapping requests needed supervisory approval before they counted.' },
    ],
    process: [
      { phase: '01', title: 'Study', body: 'Construction-site operations and the manual attendance process.' },
      { phase: '02', title: 'Configure', body: 'Users, roles, sites, projects and sample records across mobile and web.' },
      { phase: '03', title: 'Test & Report', body: 'Functional testing, UAT, defect coordination and the final QA report.' },
    ],
    finalDesign: {
      caption: 'Mobile attendance, admin portal and reports',
      screens: [
        { src: '/images/smi/smi-1.webp', label: 'Self Attendance (Selfie + GPS)', type: 'mobile' },
        { src: '/images/smi/smi-2.webp', label: 'Team Attendance Group Punch-In', type: 'mobile' },
        { src: '/images/smi/smi-3.webp', label: 'Leave Application & Balance', type: 'mobile' },
        { src: '/images/smi/smi-4.webp', label: 'Colour-Coded Attendance Calendar', type: 'mobile' },
        { src: '/images/smi/smi-5.webp', label: 'Workforce & Project Allocation', type: 'web' },
        { src: '/images/smi/smi-6.webp', label: 'Manual Attendance & Leave Management', type: 'web' },
        { src: '/images/smi/smi-7.webp', label: 'Live Site Map & Geofence Monitoring', type: 'web' },
        { src: '/images/smi/smi-8.webp', label: 'Employee Calendar & Attendance Tracking', type: 'web' },
      ],
    },
    outcome: {
      summary: 'Contributed to testing, UAT, configuration and product improvement by validating workforce workflows and identifying usability challenges in traditional attendance. Highlighted ways to simplify recording, reduce administrative effort and improve the experience for supervisors and workers.',
      metrics: [
        { value: 'Mobile + Web', label: 'Worker app and admin portal' },
        { value: 'Individual + Team', label: 'Two attendance modes' },
        { value: 'QA report', label: 'Final report delivered' },
      ],
      mockup: '/images/smi/smi.webp',
    },
  },

  // ================= FREELANCING PROJECTS (2) =================
  {
    slug: 'absynergy-website',
    category: 'freelance',
    title: 'ABsynergy Corporate Website',
    tagline: 'An official corporate website presenting a geospatial and heritage consultancy and its two business units to clients, partners and students.',
    description: 'Freelance product delivery for a live website: requirements, scope, third-party research, UAT, branding and handover.',
    year: '2026',
    company: 'ABsynergy',
    color: COBALT,
    skills: ['Product Discovery', 'UI/UX Architecture', 'Brand Identity'],
    tools: ['React', 'Vite', 'Tailwind CSS'],
    // Drop your hero screenshot at public/images/projects/absynergy-preview.png
    imageUrl: '/images/absynergy/absynergy-1.png',
    liveUrl: 'https://www.absynergy.co.in/',
    role: 'Freelance Product Associate · Product Development & Delivery',
    status: 'Successfully delivered and live',
    // Empty array removes the duplicate "Live Website" button (keeps "View Live Project ↗" from liveUrl)
    links: [    ],
    keywords: ['Requirement Gathering', 'Product Planning', 'Scope Management', 'Feature Prioritisation', 'Stakeholder Management', 'UAT', 'Third-party Integrations', 'Data Management Decisions', 'PRD', 'Logo Design', 'Brand Identity', 'Project Handover'],
    stack: [
      { category: 'Frontend', tech: 'React.js', purpose: 'Component-based user interface' },
      { category: 'Build Tool', tech: 'Vite', purpose: 'Development environment and build' },
      { category: 'Styling', tech: 'Tailwind CSS', purpose: 'Responsive UI styling' },
      { category: 'Runtime', tech: 'Node.js', purpose: 'JavaScript runtime and tooling' },
      { category: 'Version Control', tech: 'Git & GitHub', purpose: 'Source code management' },
      { category: 'Hosting', tech: 'Vercel', purpose: 'Production deployment' },
      { category: 'Domain', tech: 'Hostinger (.co.in)', purpose: 'Domain registration and management' },
      { category: 'Data', tech: 'Google Sheets', purpose: 'Lightweight structured data' },
      { category: 'Documents', tech: 'Google Drive & Docs', purpose: 'Project assets and documentation' },
      { category: 'Integrations', tech: 'Pixieset · YouTube · Google Drive', purpose: 'Galleries, video and document hosting' },
    ],
    meta: { team: '2 members', timeline: 'Aug 2026 – Sep 2026', platform: 'Webite', company: 'ABsynergy (Mandirayan & Vasudhayan)' },
    insights: [
      { title: 'Right-sized data beat a database', body: 'With limited data volume, Google Sheets replaced a SQL database or Supabase and kept the site lean.' },
      { title: 'Reuse beats rebuild', body: 'Pixieset, YouTube and Google Drive handle galleries, video and documents without custom infrastructure.' },
      { title: 'Two business units, one identity', body: 'Mandirayan and Vasudhayan needed their own presence under a cohesive brand, including a new logo and usage guidelines.' },
    ],
    problem: {
      statement: 'ABsynergy is a scientific and technical consultancy working across geospatial intelligence, environmental research, heritage conservation and infrastructure, through two units: Mandirayan and Vasudhayan. It needed an official digital presence that communicates its identity, technologies, domains and projects, and captures enquiries.',
      painPoints: ['No official, credible digital presence', 'Capabilities, projects and units hard to present in one place', 'No central channel for enquiries, careers and training'],
    },
    solution: {
      summary: 'I turned raw client input into a structured PRD and an 11-module website, coordinating the developer from first discussion through live launch.',
      points: [
        'Homepage, About, Technologies and Domains',
        'Dedicated sections for the Mandirayan and Vasudhayan business units',
        'Projects, Careers & Training, Technology Partners & Clients',
        'Gallery with photos, videos, technical documents, 3D outputs and FAQ',
        'Contact and enquiry forms with map, social links and a full footer',
        'Designed the ABsynergy logo and supporting usage guidelines',
      ],
    },
    considerations: [
      { title: 'Scope and timeline', body: 'A two-person team and a short delivery window required clear prioritisation of features.' },
      { title: 'Data approach', body: 'Google Sheets was chosen over a SQL database or Supabase because of the limited data volume.' },
      { title: 'Third-party integrations', body: 'Services were evaluated for functionality, accessibility and maintenance effort.' },
      { title: 'Hosting and domain', body: 'Domain research, a .co.in domain on Hostinger and Vercel deployment were coordinated for launch.' },
    ],
    process: [
      { phase: '01', title: 'Requirements', body: 'Client discussions, requirement clarification, the PRD and scope finalisation.' },
      { phase: '02', title: 'Build coordination', body: 'Workflows, module-wise requirements, feedback loops and revisions with the developer.' },
      { phase: '03', title: 'UAT & launch', body: 'Feature validation, deployment, production checks and client handover.' },
    ],
    finalDesign: {
      caption: 'Corporate website: homepage, units, projects, gallery and enquiry flow',
      // Add your screenshots into public/images/projects/
      screens: [
        '/images/absynergy/absynergy-1.png',
        '/images/absynergy/absynergy-2.png',
        '/images/absynergy/absynergy-3.png',
        '/images/absynergy/absynergy-4.png',
      ],
      liveUrl: 'https://www.absynergy.co.in/',
    },
    outcome: {
      summary: 'Delivered ABsynergy\'s official corporate website as a live platform within the agreed scope, with complete handover documentation covering requirements, credentials, database structure, deployment, release and branding guidelines.',
      metrics: [
        { value: '11', label: 'Website modules delivered' },
        { value: '2', label: 'Business units presented' },
        { value: '7', label: 'Documents delivered' },
      ],
      // Add your screen-recording MP4 at public/images/projects/absynergy-walkthrough.mp4
      mockup: '/images/absynergy/absynergy-walkthrough.mp4',
    },
  },
  {
    slug: 'bss-nagpur-hub',
    category: 'freelance',
    title: 'BSS Nagpur Hub',
    tagline: 'An Android app that moves a community organisation\'s bookings, announcements and administration from manual processes to one simple digital system.',
    description: 'Freelance product planning and delivery: five-phase scope, member and admin journeys, Flutter and Supabase, UAT.',
    year: '2026',
    company: 'BSS Nagpur',
    color: EMERALD,
    skills: ['Product Strategy & Planning', 'User Journeys & UX', 'Overall Testing & UAT'],
    tools: ['Flutter', 'Supabase', 'Android Studio'],
    // Drop your two hero mobile screenshots in public/images/bss/
    mobileImages: ['/images/bss/bss-3.jpeg', '/images/bss/bss-8.jpeg'],
    role: 'Freelance Product Associate · Product Planning, Development & Delivery',
    status: 'Development substantially complete · final testing and Google Play release pending',
    links: [],
    keywords: ['Product Discovery', 'Requirement Analysis', 'Scope Management', 'Feature Prioritisation', 'User Journey Mapping', 'Admin Workflow Design', 'Business Rules', 'Flutter', 'Supabase', 'UAT', 'Client Communication', 'Developer Coordination'],
    stack: [
      { category: 'Mobile', tech: 'Flutter', purpose: 'Android application development' },
      { category: 'Language', tech: 'Dart', purpose: 'Application logic' },
      { category: 'Backend', tech: 'Supabase', purpose: 'Backend services and data management' },
      { category: 'Database', tech: 'Supabase PostgreSQL', purpose: 'Structured application data' },
      { category: 'Authentication', tech: 'Supabase Auth', purpose: 'User authentication' },
      { category: 'IDE', tech: 'Android Studio', purpose: 'Development and debugging' },
      { category: 'Tools', tech: 'Android SDK', purpose: 'Android build environment' },
      { category: 'Deployment', tech: 'Google Play Console', purpose: 'Planned publishing' },
    ],
    meta: { team: '2 members', timeline: 'Sep 2026 – Present', platform: 'Mobile Application (Android)', company: 'Brahma Chaitanya Seva Samiti, Nagpur' },
    insights: [
      { title: 'Phases keep delivery calm', body: 'Splitting the app into five phases created clear deliverables and managed dependencies.' },
      { title: 'Members and admins need different journeys', body: 'Booking, administration and access needs were organised into separate, simple workflows.' },
      { title: 'A calendar makes availability obvious', body: 'A calendar view of booking availability supports Upasna, Special Bhajan and Paduka Mukkam bookings.' },
    ],
    problem: {
      statement: 'BSS Nagpur ran bookings and announcements through manual processes. The app gives members one place to book Upasna, Special Bhajan and Paduka Mukkam, see availability on a calendar, track bookings and receive alerts, while administrators manage bookings, announcements and notifications.',
      painPoints: ['Manual booking and administration', 'No central place for announcements and alerts', 'No simple view of availability or booking history'],
    },
    solution: {
      summary: 'I defined the product scope, designed member and admin journeys and coordinated development of a Flutter and Supabase app in five phases.',
      points: [
        'Gathered raw requirements and finalised a phased functional scope with the client',
        'Mapped journeys for registration, login, profile, bookings, calendar, alerts and admin workflows',
        'Documented business rules, booking validations and workflow dependencies',
        'Chose Supabase for database and authentication and Flutter for the app, then briefed the developer',
        'Tracked features, bugs, enhancements, progress and payments',
        'Ran UAT and turned user feedback into improvements',
      ],
    },
    considerations: [
      { title: 'Phased development', body: 'Five phases structure development, manage dependencies and allow incremental delivery.' },
      { title: 'Centralised backend', body: 'Supabase covers authentication, structured data and backend needs in one platform.' },
      { title: 'Member and admin separation', body: 'Distinct journeys keep bookings, administration and access appropriately organised.' },
      { title: 'Digitising manual processes', body: 'Existing organisational processes became digital workflows with booking validations and announcements.' },
      { title: 'Iterative improvement', body: 'UAT observations and user feedback refined behaviour and surfaced missing functionality.' },
    ],
    process: [
      { phase: 'Phase 1', title: 'Foundation & user management', body: 'Welcome page, authentication, profiles and backend setup.' },
      { phase: 'Phase 2', title: 'Home & primary bookings', body: 'Home dashboard, calendar view, quick actions, Upasna and Special Bhajan bookings.' },
      { phase: 'Phase 3', title: 'Member activities', body: 'Alerts, My Bookings, Paduka Mukkam and Pravachan modules.' },
      { phase: 'Phase 4', title: 'Admin management', body: 'Admin panel, booking management, announcements and notifications.' },
      { phase: 'Phase 5', title: 'Reports, testing & release', body: 'Reporting, UAT, validation and Google Play release preparation.' },
    ],
    finalDesign: {
      caption: 'Member journeys, calendar, bookings and the admin panel',
      screens: [
        '/images/bss/bss-1.jpeg',
        '/images/bss/bss-2.jpeg',
        '/images/bss/bss-3.jpeg',
        '/images/bss/bss-4.jpeg',
        '/images/bss/bss-5.jpeg',
        '/images/bss/bss-6.jpeg',
        '/images/bss/bss-7.jpeg',
        '/images/bss/bss-8.jpeg',
      ],
    },
    outcome: {
      summary: 'Translated organisational requirements into a structured mobile product scope with five clearly defined phases and separate member and administrator journeys. Major development is substantially complete; final testing, release preparation and Google Play deployment remain.',
      metrics: [
        { value: '5', label: 'Development phases' },
        { value: '2', label: 'User roles: member and admin' },
        { value: '3', label: 'Booking workflows digitised' },
      ],
      // Drop your app walkthrough recording in public/images/bss/
      mockup: '/images/bss/bss-walkthrough.mp4',
    },
  },

  // ================= PERSONAL PROJECTS (1) =================
  // ================= PERSONAL PROJECTS (1) =================
  {
    slug: 'shadingview',
    category: 'personal',
    title: 'ShadingView',
    tagline: 'Shade it. Save it. View it. A colour palette and brand design workspace that turns HEX codes into reusable brand colour systems.',
    description: 'Create palettes by hand, from images or with AI, then preview them on real website, mobile and marketing designs.',
    year: '2026',
    company: 'Personal Project',
    color: PLUM,
    skills: ['0-to-1 Product Delivery','Product Design', 'AI Integration'],
    tools: ['React', 'TypeScript', 'Gorg API'],
    // Card preview screenshot (shows inside the elevated browser frame on the right)
    imageUrl: '/images/shading-view/shading-view-0.webp',
    liveUrl: 'https://shading-view.vercel.app/',
    role: 'Product Design & Development · Personal Project',
    status: 'Completed and deployed',
    // Keeps "View Live Project ↗" (from liveUrl) + "GitHub ↗" without duplicating the live app button
    links: [    ],
    keywords: ['Colour Palette Management', 'Brand Design', 'Design Systems', 'AI Integration', 'Colour Intelligence', 'Role-Based Access', 'React', 'TypeScript', 'Supabase', 'Vercel'],
    stack: [
      { category: 'Frontend', tech: 'React, TypeScript', purpose: 'Interface and interactive design experiences' },
      { category: 'Build Tool', tech: 'Vite', purpose: 'Development and build' },
      { category: 'Styling', tech: 'Tailwind CSS', purpose: 'UI styling' },
      { category: 'Icons', tech: 'Lucide React', purpose: 'Iconography' },
      { category: 'Backend', tech: 'Supabase', purpose: 'Backend services and database connectivity' },
      { category: 'Database', tech: 'PostgreSQL (Supabase)', purpose: 'Users, palettes, shades, favourites, combinations' },
      { category: 'Authentication', tech: 'Supabase Auth', purpose: 'Sign-in and session management' },
      { category: 'AI', tech: 'Groq API', purpose: 'AI palette generation' },
      { category: 'Deployment', tech: 'Vercel', purpose: 'Hosting' },
    ],
    meta: { team: 'Solo build', timeline: 'Personal project', platform: 'Web', company: 'Personal Project' },
    insights: [
      { title: 'Palettes should be systems, not HEX lists', body: 'Editable shade libraries (L1–L6, D1–D6) turn base colours into reusable brand colour systems.' },
      { title: 'Preview colour in context', body: 'Colour Playground applies palettes to website, mobile and marketing components in light and dark modes.' },
      { title: 'Readability is part of colour', body: 'Colour Intelligence evaluates harmony, balance, readability and pairing, with creative suggestions.' },
    ],
    problem: {
      statement: 'Colour palettes usually stop at a list of HEX codes. ShadingView lets users create palettes manually, from images and documents or with AI, then apply them to real design components and export brand-ready combinations.',
      painPoints: ['Palettes limited to static HEX codes', 'Hard to picture colours on real website, mobile and marketing designs', 'No quick way to check harmony, readability and pairing'],
    },
    solution: {
      summary: 'A React and Supabase workspace covering palette creation, discovery, a colour playground, colour intelligence and an admin panel for curated palettes.',
      points: [
        'Three creation methods: manual, image or document extraction (PNG, JPG, WEBP, PDF up to 10 MB) and AI generation',
        'Editable shade library with light and dark shades for every base colour',
        'Discover: curated palettes filtered by colour, family, industry, mood and style, with favourites and personal copies',
        'Colour Playground: website, mobile and marketing previews in light and dark modes',
        'Colour Intelligence: personality, harmony, balance, readability, pairing and creative insights',
        'Export as PNG, JPG or PDF, plus an admin panel for users and published palettes',
      ],
    },
    considerations: [
      { title: 'Secrets stay server-side', body: 'Private keys such as the Groq API key must never be exposed in frontend environment variables.' },
      { title: 'Role-based access', body: 'Users and administrators get different areas, supported by database Row Level Security policies.' },
      { title: 'Curated vs personal palettes', body: 'Published palettes stay separate from personal ones; users copy them to edit.' },
    ],
    process: [
      { phase: '01', title: 'Define the system', body: 'Palette, then shade library, then combinations applied to real components.' },
      { phase: '02', title: 'Build', body: 'React, TypeScript, Vite and Tailwind on a Supabase backend with Groq for AI.' },
      { phase: '03', title: 'Deploy', body: 'Hosted on Vercel and connected to Supabase services.' },
    ],
    finalDesign: {
      caption: 'User dashboard, Colour Playground, Colour Intelligence and admin panel',
      screens: [
        '/images/shading-view/shading-view-1.png',
        '/images/shading-view/shading-view-2.png',
        '/images/shading-view/shading-view-3.png',
        '/images/shading-view/shading-view-4.png',
        '/images/shading-view/shading-view-5.png',
        '/images/shading-view/shading-view-6.png',
        '/images/shading-view/shading-view-7.png',
        '/images/shading-view/shading-view-8.png',
        '/images/shading-view/shading-view-9.png',
        '/images/shading-view/shading-view-10.png',
      ],
      liveUrl: 'https://shading-view.vercel.app/',
    },
    outcome: {
      summary: 'ShadingView brings palette creation, brand colour management, colour analysis and design experimentation into one workspace. It is completed and deployed, moving beyond static colour collections to reusable colour systems applied to practical design components.',
      metrics: [
        { value: '3', label: 'Palette creation methods' },
        { value: '12', label: 'Shades per base colour (L1–L6, D1–D6)' },
        { value: '3', label: 'Export formats: PNG, JPG, PDF' },
      ],
      mockup: '/images/shading-view/shading-view.mp4',
    },
  },
]

export const getProject = (slug: string | null) => projects.find((p) => p.slug === slug)
