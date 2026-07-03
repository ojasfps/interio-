import { motion } from 'framer-motion'
import Button from '@/components/Button'
import FadeImage from '@/components/FadeImage'
import { EASE_LUXE } from '@/lib/motion'
import { BRAND } from '@/data/site'

// Headline split into lines for a staged reveal.
const HEADLINE_LINES = ['Architectural elegance,', 'tailored for', 'local living.']

const lineVariant = {
  hidden: { opacity: 0, y: '110%' },
  visible: (i) => ({
    opacity: 1,
    y: '0%',
    transition: { delay: 0.15 + i * 0.12, duration: 1, ease: EASE_LUXE },
  }),
}

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 md:pt-32 lg:pt-36">
      <div className="mx-auto grid max-w-editorial grid-cols-1 gap-y-14 px-6 sm:px-8 lg:grid-cols-12 lg:gap-x-16 lg:px-12">
        {/* Left — editorial copy */}
        <div className="flex flex-col justify-center lg:col-span-6 lg:pb-24 lg:pt-10">
          <motion.span
            className="eyebrow mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.05, duration: 0.8, ease: EASE_LUXE }}
          >
            {BRAND.city}, {BRAND.region}
          </motion.span>

          <h1 className="text-display font-serif text-ink">
            {HEADLINE_LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  custom={i}
                  variants={lineVariant}
                  initial="hidden"
                  animate="visible"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-8 max-w-prose text-base leading-relaxed text-muted md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9, ease: EASE_LUXE }}
          >
            Creating a better place to live in Ranchi through timeless interiors inspired by
            architecture, craftsmanship and natural materials.
          </motion.p>

          <motion.div
            className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.9, ease: EASE_LUXE }}
          >
            <Button href="#contact">Book Consultation</Button>
            <Button href="#portfolio" variant="ghost" arrow>
              View Projects
            </Button>
          </motion.div>
        </div>

        {/* Right — full-height image */}
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1.2, ease: EASE_LUXE }}
        >
          <div className="zoom-parent relative aspect-[4/5] w-full overflow-hidden lg:aspect-auto lg:h-[82vh]">
            <FadeImage
              id="photo-1600210492486-724fe5c67fb0"
              alt="Sunlit luxury living room with warm oak, travertine and minimal furniture"
              width={1600}
              zoom
              loading="eager"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="img-veil pointer-events-none absolute inset-0" />
            {/* Corner caption — architectural detail */}
            <div className="absolute bottom-6 left-6 flex items-center gap-3 text-canvas">
              <span className="h-px w-8 bg-canvas/70" />
              <span className="text-[0.62rem] font-light uppercase tracking-widest">
                Harmu Residence · 2024
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
