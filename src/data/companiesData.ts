// ============================================================
//  companiesData.ts — the "WORKED WITH" logo strip (About section)
//
//  HOW TO EDIT
//  - name    : shown as a text wordmark until you add a real logo
//  - url     : opens in a new tab ('#' = no link yet)
//  - logo    : OPTIONAL. Put a black/dark SVG or PNG in /public/logos/ and set
//              logo: '/logos/elorca.svg'. It is auto-converted to match the theme.
//  - enabled : set false to hide a slot. The last 3 are spare slots for more
//              internship companies — fill in name/url and set enabled: true.
// ============================================================
export interface Company {
  name: string
  url: string
  logo?: string
  enabled?: boolean
}

export const companies: Company[] = [
  { name: 'TechWalnut', url: 'https://www.techwalnut.com/' }, // internship (parent company of Elorca)
  { name: 'ABsynergy', url: 'https://www.absynergy.co.in/' }, // freelance
  { name: 'BSS Nagpur', url: '#' }, // freelance (Brahma Chaitanya Seva Samiti) – add a link if there is one

  // ---- Hidden slots: set enabled: true to show them ----
  { name: 'ELORCA', url: 'https://elorca.com/', enabled: true }, // TechWalnut's associated brand
  { name: 'Company Five', url: '#', enabled: false },
]
