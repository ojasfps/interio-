// Shared Framer Motion variants. Kept subtle and Apple-like: short travel,
// long easing. Reduced-motion is handled by Framer's `useReducedMotion`
// inside the Reveal wrapper, so these can stay expressive.

export const EASE_LUXE = [0.22, 1, 0.36, 1]

// A gentle rise + fade — the default reveal.
export const rise = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_LUXE },
  },
}

// Pure fade, no travel — for large imagery.
export const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.1, ease: EASE_LUXE } },
}

// Container that staggers its children.
export const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
}

// Child item for staggered lists.
export const staggerItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_LUXE },
  },
}

// Line that draws itself (scaleX) — used for hairline dividers.
export const drawLine = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.1, ease: EASE_LUXE },
  },
}

// Standard viewport config for scroll reveals.
export const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' }
