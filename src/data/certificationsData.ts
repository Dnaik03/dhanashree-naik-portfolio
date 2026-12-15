// ============================================================
//  certificationsData.ts — add new certificates by appending to this array
//  The carousel scrolls sideways automatically as more are added.
//    short   : text shown on the metal seal (keep it short)
//    courses : optional list of included course certificates shown when unrolled
// ============================================================
export interface Certification {
  title: string
  issuer: string
  short: string
  tags: string[]
  verifyUrl: string
  courses?: string[]
}

export const certifications: Certification[] = [
  {
    title: 'AI Product Manager Professional Certification',
    issuer: 'IBM',
    short: 'IBM',
    tags: ['Product Management', 'AI', 'Product Strategy'],
    verifyUrl: 'https://coursera.org/share/54fb358bf78d2bdb454a3fcfa8301aaa',
    courses: [
      'Product Management: An Introduction',
      'Product Management: Foundations & Stakeholder Collaboration',
      'Product Management: Initial Product Strategy and Plan',
      'Product Management: Developing and Delivering a New Product',
      'AI Foundations: How Artificial Intelligence Works',
      'Generative AI Essentials: From Fundamentals to Real-World Applications',
      'Prompt Engineering for Generative AI: Build Better AI Prompts',
      'Generative AI: Foundation Models and Platforms',
      'Product Management: Building AI-Powered Products',
      'Generative AI: Supercharge Your Product Management Career',
    ],
  },
  {
    title: 'Prompt Engineering Specialization',
    issuer: 'Vanderbilt University',
    short: 'VAND',
    tags: ['Generative AI', 'Prompt Engineering', 'AI Applications'],
    verifyUrl: 'https://coursera.org/share/5dffbe414fd52b1d62f4325496f62937',
    courses: [
      'Prompt Engineering for ChatGPT',
      'ChatGPT Advanced Data Analysis',
      'Trustworthy Generative AI',
    ],
  },
  {
    title: 'AI-Powered UI/UX Specialization',
    issuer: 'AI Certs / Coursera',
    short: 'AI UX',
    tags: ['AI', 'UX', 'Product Design'],
    verifyUrl: 'https://coursera.org/share/5cfe58aceabff356c2245c4d342b5ec5',
    courses: [
      'AI Foundations & Design Thinking',
      'AI Tools, Data, and Experience Design',
      'Design Strategy, Future Trends & Implementation with AI',
    ],
  },
]