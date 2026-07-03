// ------------------------------------------------------------------
// Projects. `featured` drives the magazine-spread section; `portfolio`
// drives the filterable grid. Image ids are Unsplash photo ids.
// ------------------------------------------------------------------

// Locations used by the portfolio filter (order matters for the dropdown).
export const LOCATIONS = ['All', 'Harmu Bypass', 'Bariatu', 'Kanke Road', 'Lalpur']

// Alternating full-bleed editorial features.
export const FEATURED_PROJECTS = [
  {
    no: '01',
    title: 'The Warm Minimalist',
    location: 'Harmu Bypass Road',
    year: '2024',
    scope: '4 BHK · 2,100 sq ft',
    summary:
      'An apartment stripped to its essentials and rebuilt in oak and honed travertine — a home that lets daylight do the decorating.',
    image: 'photo-1616486338812-3dadae4b4ace',
  },
  {
    no: '02',
    title: 'Quiet Contemporary',
    location: 'Bariatu',
    year: '2023',
    scope: '3 BHK · 1,650 sq ft',
    summary:
      'Continuous stone floors, hidden joinery and a restrained palette turn a compact plan into something that breathes.',
    image: 'photo-1618219908412-a29a1bb7b86e',
  },
  {
    no: '03',
    title: 'The Monolithic Villa',
    location: 'Lalpur',
    year: '2024',
    scope: 'Independent Villa · 4,200 sq ft',
    summary:
      'A single material language — plaster, timber and bronze — carried from the entrance court through every private room.',
    image: 'photo-1600607687939-ce8a6c25118c',
  },
]

// Full portfolio for the filterable grid.
export const PORTFOLIO_PROJECTS = [
  {
    id: 'minimalist-haven',
    title: 'The Minimalist Haven',
    location: 'Harmu Bypass',
    typology: '4 BHK',
    area: '2,100 sq ft',
    tier: 'Premium',
    year: '2024',
    image: 'photo-1615873968403-89e068629265',
  },
  {
    id: 'sleek-contemporary',
    title: 'Sleek Contemporary',
    location: 'Bariatu',
    typology: '3 BHK',
    area: '1,650 sq ft',
    tier: 'Elite',
    year: '2023',
    image: 'photo-1616137466211-f939a420be84',
  },
  {
    id: 'urban-japandi',
    title: 'Urban Japandi Oasis',
    location: 'Kanke Road',
    typology: '3 BHK',
    area: '1,800 sq ft',
    tier: 'Premium',
    year: '2024',
    image: 'photo-1600566753086-00f18fb6b3ea',
  },
  {
    id: 'monolithic-villa',
    title: 'The Monolithic Villa',
    location: 'Lalpur',
    typology: 'Independent Villa',
    area: '4,200 sq ft',
    tier: 'Elite',
    year: '2024',
    image: 'photo-1600585154340-be6161a56a0c',
  },
]
