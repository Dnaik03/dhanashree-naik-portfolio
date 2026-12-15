// Shared types used across components.

// Intro sequence stages (driven by the GSAP timeline in App.tsx)
//  logo   → 0.0s–0.7s  DN monogram draws in
//  expand → 0.7s–1.3s  DN expands into "DHANASHREE NAIK"
//  burst  → 1.3s–1.8s  letters scatter into particles, hero text fades in
//  done   → 1.8s+      preloader removed
export type Phase = 'logo' | 'expand' | 'burst' | 'done'

export type Theme = 'light' | 'dark'
