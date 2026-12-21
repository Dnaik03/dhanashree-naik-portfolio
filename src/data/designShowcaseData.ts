export type DesignCategory = 'brand' | 'mockup' | 'print' | 'ui'

export interface DesignItem {
  id: string
  title: string
  description: string
  category: DesignCategory
  imageUrl: string
  /** Optional extra images (full mockup, back cover, brochure spread, etc.) shown on click */
  gallery?: string[]
  /** Optional specific Behance project URL; falls back to profile URL */
  behanceUrl?: string
}

export const BEHANCE_PROFILE_URL = 'https://www.behance.net/dhanashree_naik'

export const designItems: DesignItem[] = [
  {
    id: 'book-covers-silent-witness',
    title: 'Book Covers — The Silent Witness',
    description: 'Editorial book cover design and cover mockups.',
    category: 'print',
    imageUrl: '/images-optimized/design/book-covers.webp',
    gallery: [
      '/images-optimized/design/bc-1.webp',
      '/images-optimized/design/bc-2.webp',
    ],
    behanceUrl: 'https://www.behance.net/gallery/255424175/Typography-Color-Theory-in-Design-with-Canva',
  },
  {
    id: 'social-media-posts',
    title: 'Social Media Posts',
    description: 'Curated social media post templates and visual stories.',
    category: 'ui',
    imageUrl: '/images-optimized/design/social-media.webp',
    gallery: [
      '/images-optimized/design/sm-1.webp',
      '/images-optimized/design/sm-2.webp',
    ],
    behanceUrl: 'https://www.behance.net/gallery/255375297/Canva-Design-Fundamentals',
  },
  /** 
  {
    id: 'brand-identity-monograms',
    title: 'Brand Identity & Monograms',
    description: 'Visual identity marks and logo explorations.',
    category: 'brand',
    imageUrl: '/images/design/behance-3-identity.png',
    gallery: [
      '/images/design/behance-3-identity.png',
    ],
    behanceUrl: BEHANCE_PROFILE_URL,
  },
  {
    id: 'packaging-mockups',
    title: 'Packaging & Bottle Mockups',
    description: 'Clean bottle, label, and product mockup presentations.',
    category: 'mockup',
    imageUrl: '/images/design/behance-4-packaging.png',
    gallery: [
      '/images/design/behance-4-packaging.png',
    ],
    behanceUrl: BEHANCE_PROFILE_URL,
  },
  {
    id: 'editorial-carousels',
    title: 'Editorial Carousel Series',
    description: 'Minimalist typography and illustration carousel covers.',
    category: 'ui',
    imageUrl: '/images/design/behance-5-carousel.png',
    gallery: [
      '/images/design/behance-5-carousel.png',
    ],
    behanceUrl: BEHANCE_PROFILE_URL,
  },
  {
    id: 'posters-standees-grid',
    title: 'Posters & Standee Layouts',
    description: 'Structured poster and exhibition standee graphics.',
    category: 'print',
    imageUrl: '/images/design/behance-6-posters.png',
    gallery: [
      '/images/design/behance-6-posters.png',
    ],
    behanceUrl: BEHANCE_PROFILE_URL,
  },
  */
]