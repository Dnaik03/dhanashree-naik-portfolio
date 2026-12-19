// ============================================================
// skillsData.ts — Independent Workflow + Skill Domains
// ============================================================

export interface SkillCard {
  id: string
  shortLabel: string
  category: string
  tier: 'Primary' | 'Core'
  description: string
  capabilities: string[]
  tools: string[]
  appliedTo: string[]
  provenIn: string[]
}

export const skillsIntro = {
  eyebrow: '04 / SKILLS & CAPABILITIES',
  title: 'The skills behind',
  titleAccent: 'the product',
  subtitle:
    'A blend of product thinking, experience design, technical understanding and delivery skills used to turn user needs into practical digital products.',
  hint: 'Drag or use the arrows to browse · Select a card to explore',
}

export type HowIWorkStep = {
  num: string
  title: string
  tagline: string
  buildPhase: string
  detail: string
  includes: string
  artifact: string
  stage: 0 | 1 | 2 | 3 | 4 | 5
}

// ============================================================
// HOW I WORK — Independent 6-step product journey
// ============================================================

export const howIWorkSteps: HowIWorkStep[] = [
  {
    num: '01',
    title: 'Understand',
    tagline: 'Listen first, map the real friction',
    detail: 'User problems, business requirements, stakeholder discussions and research.',
    includes: 'Problem discovery, user pain points, stakeholder goals & edge cases.',
    artifact: 'Problem framing & discovery notes',
    buildPhase: 'Blueprint',
    stage: 0,
  },
  {
    num: '02',
    title: 'Define',
    tagline: 'Turn ambiguity into clear structure',
    detail: 'Features, requirements, user journeys, workflows and product documentation.',
    includes: 'PRDs, user journeys, system architecture & feature prioritisation.',
    artifact: 'PRDs, user flows & specs',
    buildPhase: 'Structure',
    stage: 1,
  },
  {
    num: '03',
    title: 'Design',
    tagline: 'Shape intuitive screens & interactions',
    detail: 'Interface concepts, wireframes, prototypes and user experiences.',
    includes: 'Wireframes, visual palette, UI hierarchy & interactive prototypes.',
    artifact: 'Wireframes, UI & interactive prototypes',
    buildPhase: 'Walls',
    stage: 2,
  },
  {
    num: '04',
    title: 'Coordinate',
    tagline: 'Keep momentum across build & handoff',
    detail: 'Development activities, communication, implementation and progress.',
    includes: 'Component specs, dev syncs, responsive rules & build alignment.',
    artifact: 'Build syncs, specs & release alignment',
    buildPhase: 'Roof & Exterior',
    stage: 3,
  },
  {
    num: '05',
    title: 'Validate',
    tagline: 'Test edge cases before users do',
    detail: 'Functional testing, UAT, bug identification and requirement validation.',
    includes: 'UAT checklists, edge-case QA, bug logs & live flow verification.',
    artifact: 'UAT checklists & QA bug logs',
    buildPhase: 'Landscaping',
    stage: 4,
  },
  {
    num: '06',
    title: 'Improve',
    tagline: 'Learn, refine, and accelerate with AI',
    detail: 'Feedback analysis, product refinement and AI-assisted problem-solving.',
    includes: 'User feedback loops, rapid refinements & AI-assisted workflows.',
    artifact: 'Iteration loops & faster workflows',
    buildPhase: 'Live & Lit',
    stage: 5,
  },
]

// ============================================================
// SKILL DOMAINS — Independent capability categories
// ============================================================

export const skillCards: SkillCard[] = [
  // 01 — PRODUCT STRATEGY & MANAGEMENT
  {
    id: '01',
    shortLabel: 'Product Strategy',
    category: 'Product Strategy & Management',
    tier: 'Primary',
    description:
      'Understanding business objectives and user problems, identifying product opportunities, translating requirements into features, and supporting product decisions through structured analysis and stakeholder collaboration.',
    capabilities: [
      'Product Discovery & Problem Framing',
      'Business & Functional Requirement Analysis',
      'User Research & Pain Point Identification',
      'Feature Definition & Prioritisation',
      'Product Roadmapping & Lifecycle Fundamentals',
      'User Journey Mapping & Value Proposition',
      'Stakeholder Management & Goal Alignment',
      'Product Improvement & Decision Making',
    ],
    tools: [
      'Jira',
      'Trello',
      'Google Forms',
      'Google Sheets',
      'Google Docs',
      'draw.io',
    ],
    appliedTo: [
      'SaaS Products',
      'Web & Mobile Applications',
      'Enterprise Solutions',
      'Internal Business Systems',
      'Consumer-facing Digital Products',
    ],
    provenIn: [
      'ShadingView',
      'ABsynergy',
      'BSS Nagpur Hub',
      'MazaCard',
      'Lively Libraries',
    ],
  },

  // 02 — UI/UX & VISUAL EXPERIENCE
  {
    id: '02',
    shortLabel: 'UI/UX Design',
    category: 'UI/UX & Visual Experience',
    tier: 'Primary',
    description:
      'Translating product requirements and user workflows into clear, intuitive digital experiences through interface design, wireframing, prototyping and visual communication.',
    capabilities: [
      'User-Centred Design & Usability Principles',
      'Information Architecture & User Flows',
      'Wireframing & Low-fidelity Prototypes',
      'High-fidelity UI & Visual Hierarchy',
      'Interactive Prototyping & Interaction Design',
      'Responsive Design & UI Consistency',
      'Design Systems & Dev Handoff',
      'Visual Communication & Presentation Design',
    ],
    tools: [
      'Figma',
      'Canva',
    ],
    appliedTo: [
      'Web Interfaces',
      'Mobile App Interfaces',
      'Dashboards',
      'Product Prototypes',
      'Brand & Visual Assets',
    ],
    provenIn: [
      'ShadingView',
      'ABsynergy',
      'BSS Nagpur Hub',
      'MazaCard',
      'ZSI',
    ],
  },

  // 03 — TECHNICAL UNDERSTANDING, DEVELOPMENT & AI
  {
    id: '03',
    shortLabel: 'Tech & AI',
    category: 'Technical Understanding, Development & AI',
    tier: 'Core',
    description:
      'Understanding how digital products are designed, developed and integrated. Comfortable discussing technical requirements with development teams, exploring feasibility and using AI tools to support research, ideation and problem-solving.',
    capabilities: [
      'Frontend Web & Mobile Dev Fundamentals',
      'Backend, SQL & Relational Database Concepts',
      'REST APIs & Third-party Integrations',
      'Authentication, Authorisation & RBAC',
      'System Workflows, Feasibility & Dependencies',
      'Version Control & Deployment Fundamentals',
      'Generative AI & Prompt Engineering',
      'AI-assisted Prototyping & Workflow Automation',
    ],
    tools: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Flutter',
      'Dart',
      'Node.js',
      'Supabase',
      'PostgreSQL',
      'Git & GitHub',
      'VS Code',
      'Android Studio',
      'Vercel',
      'Hostinger',
      'ChatGPT',
      'Claude',
    ],
    appliedTo: [
      'Web & Mobile Applications',
      'SaaS & Database-driven Products',
      'API-integrated Systems',
      'AI-assisted Product Workflows',
      'Product Prototyping & Development',
    ],
    provenIn: [
      'BSS Nagpur Hub',
      'ABsynergy',
      'ShadingView',
      'MazaCard',
    ],
  },

  // 04 — PRODUCT ANALYTICS & DATA
  {
    id: '04',
    shortLabel: 'Product Analytics',
    category: 'Product Analytics, Metrics & Research',
    tier: 'Primary',
    description:
      'Understanding product performance through metrics, research, feedback and foundational data analysis. Familiar with how product teams measure user behaviour, identify friction and evaluate opportunities for improvement.',
    capabilities: [
      'Product Metrics, KPIs & Performance Tracking',
      'Activation, Engagement, Retention & Churn',
      'Funnel Analysis & Feature Adoption',
      'SQL Fundamentals (SELECT, GROUP BY, JOINs)',
      'A/B Testing & Hypothesis Definition',
      'Data Interpretation & Business Reporting',
      'User Research & Survey Analysis',
      'Feedback Analysis & Insight Synthesis',
    ],
    tools: [
      'Microsoft Excel',
      'Google Sheets',
      'Google Forms',
      'SQL (Foundational)',
      'Mixpanel (Conceptual Familiarity)',
      'Amplitude (Conceptual Familiarity)',
    ],
    appliedTo: [
      'Product Performance Analysis',
      'User Behaviour & Feedback',
      'Feature Improvement',
      'Product Research',
      'Business Reporting',
    ],
    provenIn: [
      'ShadingView',
      'MazaCard',
      'BSS Nagpur Hub',
    ],
  },

  // 05 — PRODUCT OPERATIONS & AGILE DELIVERY
  {
    id: '05',
    shortLabel: 'Product Operations',
    category: 'Product Operations, Documentation & Agile',
    tier: 'Primary',
    description:
      'Supporting product execution through structured documentation, development coordination, process tracking and cross-functional communication, with an understanding of Agile and Scrum practices.',
    capabilities: [
      'PRDs, BRDs & Functional Specifications',
      'User Stories, Use Cases & Acceptance Criteria',
      'User Flows, ERDs & Process Mapping',
      'User Manuals & Standard Operating Procedures',
      'Agile & Scrum (Sprints, Stand-ups, Retros)',
      'Backlog Management (Epics, Stories & Tasks)',
      'Cross-functional Dev Handoff & Tracking',
      'Stakeholder & Client Communication',
    ],
    tools: [
      'Jira',
      'Trello',
      'Google Docs',
      'Google Sheets',
      'Microsoft Excel',
      'Figma',
      'draw.io',
    ],
    appliedTo: [
      'SaaS Product Operations',
      'Product Documentation',
      'ERP & Internal Systems',
      'Web & Mobile Applications',
      'Development Coordination',
      'Agile Product Teams',
    ],
    provenIn: [
      'Techwalnut Innovations',
      'ABsynergy',
      'BSS Nagpur Hub',
      'Lively Libraries',
      'MOS',
      'Green Edge ERP',
    ],
  },

  // 06 — QUALITY ASSURANCE & VALIDATION
  {
    id: '06',
    shortLabel: 'QA & Testing',
    category: 'Quality Assurance, Testing & Validation',
    tier: 'Core',
    description:
      'Validating product functionality against requirements, testing user journeys, identifying defects and coordinating with stakeholders and development teams to improve product quality and release readiness.',
    capabilities: [
      'Functional & Manual Testing',
      'User Acceptance Testing (UAT)',
      'Test Scenario & Test Case Preparation',
      'Defect Identification & Bug Reporting',
      'Positive, Negative & Edge-case Testing',
      'Requirement & User Journey Validation',
      'Cross-platform Web & Mobile Testing',
      'Regression Basics & Release Readiness',
    ],
    tools: [
      'Google Sheets',
      'Browser DevTools',
      'Android Studio',
      'GitHub',
      'Jira',
    ],
    appliedTo: [
      'Web Applications',
      'Android Applications',
      'SaaS Platforms',
      'Enterprise Systems',
      'Internal Business Applications',
    ],
    provenIn: [
      'MOS',
      'SMI Attendance',
      'MazaCard',
      'BSS Nagpur Hub',
      'Lively Libraries',
    ],
  },
]