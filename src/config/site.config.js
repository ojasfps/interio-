// =====================================================================
//  LUXE INTERIO — SITE CONFIG
// ---------------------------------------------------------------------
//  This is the ONE file to edit for business details.
//  Change the address, phone, email, socials, hours, etc. here and the
//  whole website updates. You do NOT need to touch any other file.
//
//  Tips:
//   • Keep the quotes ' ' around text values.
//   • Keep the commas at the end of each line.
//   • After editing, save the file. If the site is running, refresh the
//     browser (or restart `npm run dev`).
// =====================================================================

export const siteConfig = {
  // ---- Business identity ---------------------------------------------
  name: 'Luxe Interio',
  tagline: 'Creating a better place to live.',
  city: 'Ranchi',
  region: 'Jharkhand',
  country: 'India',
  establishedYear: 2009,

  // ---- Contact -------------------------------------------------------
  // Type the phone and email once. The clickable "call" and "email"
  // links are generated automatically from these.
  phone: '+91 98350 00000',
  email: 'studio@luxeinterio.in',

  // WhatsApp number in international format, digits only.
  // Example: '919835000000'. Leave as '' (empty) to disable WhatsApp.
  whatsapp: '919835000000',

  // Studio address — each line inside the [ ] is one line on the site.
  address: ['2nd Floor, Kanke Road', 'Ranchi 834008, Jharkhand'],

  // Opening hours (free text).
  hours: 'Mon — Sat · 10:00 to 19:00',

  // Google Maps link for the studio (optional). Leave '' to disable.
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kanke+Road+Ranchi',

  // ---- Social links --------------------------------------------------
  // Add, remove or reorder freely. `label` is the text shown on the site,
  // `url` is where it links to.
  socials: [
    { label: 'Instagram', url: 'https://instagram.com' },
    { label: 'Pinterest', url: 'https://pinterest.com' },
    { label: 'Houzz', url: 'https://houzz.com' },
    { label: 'LinkedIn', url: 'https://linkedin.com' },
  ],

  // ---- Areas served (shown in the trust strip) -----------------------
  serviceAreas: ['Harmu', 'Bariatu', 'Kanke Road', 'Lalpur'],

  // ---- Headline stats (trust strip) ----------------------------------
  stats: [
    { value: '3000+', label: 'Homes Designed' },
    { value: '15+', label: 'Years of Practice' },
  ],

  // ---- SEO / browser tab ---------------------------------------------
  // Controls the page title shown in the browser tab and search results.
  seo: {
    title: 'Luxe Interio — Luxury Interior Design in Ranchi, Jharkhand',
    description:
      'Luxe Interio designs timeless, architecturally-led interiors across Ranchi — Harmu, Bariatu, Kanke Road and Lalpur. Creating a better place to live.',
    url: 'https://www.luxeinterio.in/',
  },
}

export default siteConfig
