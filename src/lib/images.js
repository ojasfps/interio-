// Central helper so every image request is consistent, responsive and
// automatically optimised (Unsplash on-the-fly params). Store only the photo
// id in data files and let this build the final URL.

const BASE = 'https://images.unsplash.com/'

/**
 * Build a responsive Unsplash URL.
 * @param {string} id  - Unsplash photo id, e.g. "photo-1600210492486-724fe5c67fb0"
 * @param {object} opts
 * @param {number} opts.w    - target width (px)
 * @param {number} opts.q    - quality 1-100
 * @param {string} opts.ar   - optional aspect ratio "4:5" for a hard crop
 */
export function unsplash(id, { w = 1600, q = 80, ar } = {}) {
  const params = new URLSearchParams({
    q: String(q),
    w: String(w),
    auto: 'format',
    fit: 'crop',
  })
  if (ar) {
    const [a, b] = ar.split(':').map(Number)
    params.set('ar', `${a}:${b}`)
  }
  return `${BASE}${id}?${params.toString()}`
}

// Warm travertine tone used if an image ever fails to load — never a broken box.
export const IMAGE_FALLBACK =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="4" height="5"><rect width="4" height="5" fill="#E6E1D8"/></svg>`,
  )
