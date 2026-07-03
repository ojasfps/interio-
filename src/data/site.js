// ------------------------------------------------------------------
// Site content. Business details (name, contact, socials, areas) are
// pulled from the single editable config at src/config/site.config.js.
// Longer editorial copy (philosophy, process, spaces, testimonials)
// lives here. Components import from this file, never from config
// directly, so everything stays consistent.
// ------------------------------------------------------------------
import { siteConfig } from '@/config/site.config'

// Turn a display phone like "+91 98350 00000" into a valid tel: link.
const telHref = (phone) => `tel:${(phone || '').replace(/[^0-9+]/g, '')}`

export const BRAND = {
  name: siteConfig.name,
  tagline: siteConfig.tagline,
  city: siteConfig.city,
  region: siteConfig.region,
  country: siteConfig.country,
  established: siteConfig.establishedYear,
}

export const SEO = siteConfig.seo

export const NAV_LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Spaces', href: '#spaces' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Journal', href: '#journal' },
  { label: 'Contact', href: '#contact' },
]

// Trust strip — quiet proof, no cards. (Values from site.config.js)
export const TRUST_STATS = siteConfig.stats

export const SERVICE_AREAS = siteConfig.serviceAreas

// Spaces — the rooms we compose. Each has a dedicated page at /spaces/:slug.
// Image ids are Unsplash photo ids (see src/lib/images.js).
export const SPACES = [
  {
    slug: 'living-rooms',
    no: '01',
    name: 'Living Rooms',
    tagline: 'Where the home gathers — light, texture and quiet.',
    lead: 'The living room sets the tone for the entire home.',
    image: 'photo-1618221195710-dd6b41faaea6',
    description: [
      'We design the living room as the home’s centre of gravity — a space that has to work for a quiet morning coffee and a full house on a festival evening. Everything begins with how daylight moves across the room through the day, and where the eye should naturally come to rest.',
      'Warm oak, honed stone and layered textiles do the work; proportion holds it together. The result is a room that feels generous without ever feeling busy — restraint you can actually live in.',
    ],
    features: [
      'Considered daylight and sightlines',
      'Warm oak and honed stone',
      'Bespoke media and display joinery',
      'Layered, tactile textiles',
      'Concealed, dimmable lighting',
    ],
    gallery: ['photo-1616486338812-3dadae4b4ace', 'photo-1615529182904-14819c35db37'],
  },
  {
    slug: 'kitchens',
    no: '02',
    name: 'Kitchens',
    tagline: 'A working heart, detailed to the last handle.',
    lead: 'A kitchen is precision you happen to live in.',
    image: 'photo-1600489000022-c2086d79f9d4',
    description: [
      'The kitchen is the most-used room in the house, so we design it as precision first — though with us, precision and beauty are never really separate. Work triangles, storage measured to the millimetre, and surfaces chosen to age gracefully under daily use.',
      'We favour handleless cabinetry, natural stone counters and fully integrated appliances, so the room reads as calm architecture rather than a showroom of gadgets.',
    ],
    features: [
      'Ergonomic work triangle',
      'Handleless, soft-close joinery',
      'Natural stone or quartz counters',
      'Fully integrated appliances',
      'Task and ambient lighting',
    ],
    gallery: ['photo-1616137466211-f939a420be84', 'photo-1600585152220-90363fe7e115'],
  },
  {
    slug: 'bedrooms',
    no: '03',
    name: 'Bedrooms',
    tagline: 'Calm rooms composed entirely around rest.',
    lead: 'The one room that should ask nothing of you.',
    image: 'photo-1505693416388-ac5ce068fe85',
    description: [
      'A bedroom’s only job is rest, so we strip it back to exactly that. Low, soft light, a muted palette, and acoustic and blackout detailing you feel rather than notice.',
      'Bespoke wardrobes and a considered headboard wall anchor the room, while natural linen and wool keep it warm underfoot and to the touch.',
    ],
    features: [
      'Muted, restful palette',
      'Blackout and soft-light layering',
      'Bespoke fitted wardrobes',
      'Upholstered headboard walls',
      'Natural linen and wool',
    ],
    gallery: ['photo-1617103996702-96ff29b1c467', 'photo-1600210492486-724fe5c67fb0'],
  },
  {
    slug: 'bathrooms',
    no: '04',
    name: 'Bathrooms',
    tagline: 'Stone, water and warm, low light.',
    lead: 'A private room that should feel like a retreat.',
    image: 'photo-1584622650111-993a426fbf0a',
    description: [
      'We treat the bathroom as a small spa — continuous stone, warm low lighting and fittings chosen for feel as much as form. Waterproofing and ventilation are engineered so the finish stays flawless for years.',
      'Fluted glass, brushed metal and honed surfaces give the room quiet depth, while underfloor warmth makes it somewhere you actually want to linger.',
    ],
    features: [
      'Continuous honed stone',
      'Brassware chosen for touch',
      'Fluted glass and screens',
      'Underfloor heating',
      'Concealed, layered lighting',
    ],
    gallery: ['photo-1600566752355-35792bedcfea', 'photo-1600607687939-ce8a6c25118c'],
  },
  {
    slug: 'dining',
    no: '05',
    name: 'Dining',
    tagline: 'Set for long, unhurried evenings.',
    lead: 'The room where the best conversations happen.',
    image: 'photo-1617806118233-18e1de247200',
    description: [
      'The dining room is built around the table and the light above it. We size the space so a full gathering never feels cramped, and place a single considered pendant to draw everyone in.',
      'A sculptural table, comfortable seating and a quiet backdrop let the food and the company be the event — exactly as it should be.',
    ],
    features: [
      'Table sized to the room',
      'Statement pendant lighting',
      'Comfortable, enduring seating',
      'Sideboard and serving joinery',
      'Warm, dimmable ambience',
    ],
    gallery: ['photo-1616594039964-ae9021a400a0', 'photo-1567767292278-a4f21aa2d36e'],
  },
  {
    slug: 'wardrobes',
    no: '06',
    name: 'Wardrobes',
    tagline: 'Bespoke joinery, fitted to the millimetre.',
    lead: 'Storage designed as architecture, not an afterthought.',
    image: 'photo-1558997519-83ea9252edf8',
    description: [
      'Every wardrobe is drawn for the person who will use it — hanging, shelving and drawers proportioned to an actual life, not a catalogue. We use the full height of the room and the full depth of the wall.',
      'Soft-close everything, integrated lighting that comes on as you open a door, and finishes matched to the rest of the home so the joinery quietly disappears into the architecture.',
    ],
    features: [
      'Made-to-measure internal layout',
      'Full-height, full-depth use of space',
      'Integrated door-activated lighting',
      'Soft-close throughout',
      'Finishes matched to the home',
    ],
    gallery: ['photo-1595515106969-1ce29566ff1c', 'photo-1616486338812-3dadae4b4ace'],
  },
]

// Lookup helpers for the room detail pages.
export function getSpaceBySlug(slug) {
  return SPACES.find((s) => s.slug === slug) || null
}

export function getAdjacentSpaces(slug) {
  const i = SPACES.findIndex((s) => s.slug === slug)
  if (i === -1) return { prev: null, next: null }
  const prev = SPACES[(i - 1 + SPACES.length) % SPACES.length]
  const next = SPACES[(i + 1) % SPACES.length]
  return { prev, next }
}

// Philosophy — a single considered statement.
export const PHILOSOPHY = {
  eyebrow: 'Philosophy',
  quote:
    'A home is not decorated. It is composed — light, proportion and material arranged until a room finally feels inevitable.',
  body: [
    'We design from the architecture outward. Before a single finish is chosen, we study how daylight crosses a room through the day, where the eye should rest, and how a family actually moves through its own home.',
    'The result is restraint you can live in: warm oak, honed stone, plaster and linen, held together by proportion rather than ornament. Interiors made to feel quiet today and considered a decade from now.',
  ],
}

// Process — a genuine ordered sequence, so numbering is earned.
export const PROCESS_STEPS = [
  {
    no: '01',
    title: 'Consultation',
    body: 'We begin at your site — understanding how you live, the light you have, and the life you want the space to hold.',
  },
  {
    no: '02',
    title: 'Concept',
    body: 'A single, coherent design direction: spatial planning, material palette and the architectural moves that define the home.',
  },
  {
    no: '03',
    title: 'Visualization',
    body: 'Photoreal renders and detailed drawings let you walk the home before a wall is touched, refining every proportion.',
  },
  {
    no: '04',
    title: 'Execution',
    body: 'Our craftsmen and site team deliver the detail — bespoke joinery, stone, and finishes held to a single standard.',
  },
  {
    no: '05',
    title: 'Delivery',
    body: 'We hand over a home that is complete, styled and photographed — ready for the first evening you spend in it.',
  },
]

// Testimonials — editorial, first-person.
export const TESTIMONIALS = [
  {
    quote:
      'They understood the house before we did. Every room now catches the morning light exactly where we spend our time. It is the calmest home we have ever lived in.',
    name: 'Ananya & Rohit Prasad',
    detail: '4 BHK Residence · Harmu Bypass Road',
  },
  {
    quote:
      'Restraint is rare in this city. Luxe Interio gave us a home that feels expensive without ever announcing itself — warm oak, stone, and silence.',
    name: 'Dr. Vikram Sinha',
    detail: 'Independent Villa · Lalpur',
  },
]

// Contact — assembled from site.config.js. Clickable links (tel:, mailto:,
// WhatsApp) are generated automatically, so the number/email is edited once.
export const CONTACT = {
  addressLines: siteConfig.address,
  phone: siteConfig.phone,
  phoneHref: telHref(siteConfig.phone),
  email: siteConfig.email,
  emailHref: `mailto:${siteConfig.email}`,
  whatsappHref: siteConfig.whatsapp ? `https://wa.me/${siteConfig.whatsapp}` : '',
  mapUrl: siteConfig.mapUrl || '',
  hours: siteConfig.hours,
}

// Social links — `url` in config is exposed as `href` for the components.
export const SOCIALS = siteConfig.socials.map((s) => ({ label: s.label, href: s.url }))
