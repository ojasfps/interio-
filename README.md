# Luxe Interio

Luxury interior design studio website — Ranchi, Jharkhand.
Editorial, architecture-inspired marketing site built with React, Vite, Tailwind CSS, Framer Motion and Lucide.

> _Creating a better place to live._

---

## Quick start

```bash
npm install
npm run dev      # local dev server → http://localhost:5173
npm run build    # production build → /dist
npm run preview  # preview the production build
npm run lint     # eslint
```

Requires **Node 18+**.

---

## Tech

- **React 18** + **Vite 5**
- **Tailwind CSS 3.4** (design tokens in `tailwind.config.js`)
- **Framer Motion 11** (subtle scroll reveals, staged hero, animated filter/menu)
- **Lucide React** (line icons)

---

## Project structure

```
luxe-interio/
├─ public/
│  └─ favicon.png
├─ src/
│  ├─ assets/            # processed logo variants (light / dark / mark)
│  ├─ components/        # UI + section components
│  ├─ data/              # all editable copy & content (site, projects, journal)
│  ├─ hooks/             # scroll, body-lock, click-outside
│  ├─ lib/               # image helper + motion variants
│  ├─ pages/             # routed pages: Home, RoomDetail, NotFound
│  ├─ App.jsx            # router + animated page transitions
│  ├─ main.jsx           # entry
│  └─ index.css          # Tailwind layers + base styles
├─ index.html            # SEO meta, fonts, structured data
├─ tailwind.config.js    # palette, type scale, easing
├─ vite.config.js
├─ postcss.config.js
└─ eslint.config.js
```

## Routes

- `/` — the full landing page
- `/spaces/:slug` — a dedicated room page (living-rooms, kitchens, bedrooms, bathrooms, dining, wardrobes)

Navigation between pages uses animated transitions (Framer Motion + React Router).
Room content is edited in the `SPACES` array in `src/data/site.js` — name, tagline,
lead, description, features, hero image and gallery images.

> **Deploying:** this is a single-page app with client-side routing, so a deep link
> like `/spaces/kitchens` must fall back to `index.html`. Configs are already
> included: `public/_redirects` (Netlify) and `vercel.json` (Vercel). No extra setup.

## ⚙️ Editing business details (start here)

**All business information lives in one file:**

```
src/config/site.config.js
```

Open it to change the **business name, tagline, address, phone, email,
WhatsApp, opening hours, Google Maps link, social links, service areas,
headline stats, and SEO title**. It's plain, commented, and safe to edit —
no coding needed.

Two conveniences built in:
- Type the **phone** and **email** once; the clickable call/email links are
  generated automatically.
- Set the **WhatsApp** number once and `wa.me` link is built for you.

After editing, save the file and refresh the browser (or restart `npm run dev`).

## Editing content

All copy lives in `src/data/` — no need to touch component logic:

- `site.js` — brand, nav, trust stats, philosophy, **spaces (room categories)**, process, testimonials, contact, socials
- `projects.js` — featured projects + filterable portfolio (+ filter locations)
- `journal.js` — journal articles

## Images

Photography is served from **Unsplash** via `src/lib/images.js`. Each item stores
only a photo id; the helper builds a responsive, auto-formatted URL. To swap an
image, replace the `image` id in the relevant data file. If any source ever fails
to load, `FadeImage` falls back to a warm neutral tone rather than a broken box.

## Design tokens

| Token   | Value     | Use              |
| ------- | --------- | ---------------- |
| canvas  | `#FBFBFA` | page background  |
| ink     | `#1A1A19` | primary text     |
| muted   | `#6A6A68` | secondary text   |
| line    | `#E8E7E3` | hairline borders |
| accent  | `#C6A36A` | gold detail      |
| button  | `#111111` | solid buttons    |
| charcoal| `#141413` | dark footer / CTA|

Type: **Cormorant Garamond** (display serif) + **Jost** (sans / UI), loaded in `index.html`.

## Logo note

Three logo variants are generated in `src/assets/`:

- `logo-light.png` — full color lockup for light backgrounds (used in the nav)
- `logo-dark.png` — same mark with light text, for the dark footer
- `logo-mark.png` — the hexagon mark alone (used for the favicon)

The brand mark is a saturated cyan, which sits slightly outside the restrained
oak/travertine palette of the rest of the site. If you ever want the mark to fully
harmonise with the luxury aesthetic, drop a monochrome charcoal version into
`src/assets/logo-light.png` and it will flow through the nav automatically.

## Accessibility & performance

- Semantic landmarks, `alt` on all imagery, visible keyboard focus
- `prefers-reduced-motion` fully respected (reveals + hover zoom disabled)
- Lazy-loaded, responsive imagery; eager-loaded hero
- SEO meta, Open Graph, Twitter cards and `InteriorDesignService` structured data
```
