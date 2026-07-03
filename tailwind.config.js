/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Editorial container: generous gutters, restrained max width
    container: {
      center: true,
      padding: {
        DEFAULT: '1.5rem',
        sm: '2rem',
        lg: '3rem',
        xl: '4rem',
        '2xl': '5rem',
      },
      screens: {
        '2xl': '1440px',
      },
    },
    extend: {
      colors: {
        canvas: '#FBFBFA', // page background
        ink: '#1A1A19', // primary text
        muted: '#6A6A68', // secondary text
        line: '#E8E7E3', // hairline borders
        accent: '#C6A36A', // gold detail
        button: '#111111', // solid black buttons
        charcoal: '#141413', // dark footer
      },
      fontFamily: {
        // Display serif — editorial luxury headlines
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        // Geometric sans — UI, body, nav, labels
        sans: ['Jost', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        // Fluid editorial display sizes
        display: ['clamp(2.75rem, 6vw, 6rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
        headline: ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.04', letterSpacing: '-0.015em' }],
        title: ['clamp(1.5rem, 2.4vw, 2.25rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        quote: ['clamp(1.75rem, 3.4vw, 3rem)', { lineHeight: '1.18', letterSpacing: '-0.01em' }],
        eyebrow: ['0.72rem', { lineHeight: '1', letterSpacing: '0.32em' }],
        numeral: ['clamp(3.5rem, 9vw, 8rem)', { lineHeight: '0.85', letterSpacing: '-0.02em' }],
      },
      letterSpacing: {
        widest: '0.32em',
        ultra: '0.4em',
      },
      maxWidth: {
        prose: '58ch',
        editorial: '1440px',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
        38: '9.5rem',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)', // slow, expensive ease-out
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
        800: '800ms',
        1200: '1200ms',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'marquee-scroll': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 1s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        marquee: 'marquee-scroll 40s linear infinite',
      },
    },
  },
  plugins: [],
}
