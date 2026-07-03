import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Container from '@/components/Container'
import Eyebrow from '@/components/Eyebrow'
import Reveal from '@/components/Reveal'
import { EASE_LUXE } from '@/lib/motion'
import { TESTIMONIALS } from '@/data/site'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const active = TESTIMONIALS[index]

  const go = (dir) => {
    setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  return (
    <section className="py-20 md:py-30 lg:py-38">
      <Container>
        <Reveal>
          <Eyebrow>In Their Words</Eyebrow>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-10 lg:col-start-2">
            <span aria-hidden className="block font-serif text-[6rem] leading-none text-line md:text-[8rem]">
              “
            </span>

            <div className="-mt-8 min-h-[16rem] md:-mt-14 md:min-h-[18rem]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.6, ease: EASE_LUXE }}
                >
                  <p className="max-w-4xl font-serif text-quote font-light text-ink">
                    {active.quote}
                  </p>
                  <footer className="mt-10 flex items-center gap-4">
                    <span className="h-px w-10 bg-accent" />
                    <div>
                      <p className="text-[0.78rem] font-normal uppercase tracking-widest text-ink">
                        {active.name}
                      </p>
                      <p className="mt-1 text-[0.68rem] font-light uppercase tracking-widest text-muted">
                        {active.detail}
                      </p>
                    </div>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="mt-12 flex items-center gap-6">
              <div className="flex gap-3">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show testimonial ${i + 1}`}
                    className={`h-px transition-all duration-500 ease-luxe ${
                      i === index ? 'w-10 bg-ink' : 'w-6 bg-line hover:bg-muted'
                    }`}
                  />
                ))}
              </div>
              <div className="ml-auto flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors duration-300 hover:border-ink"
                  aria-label="Previous"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors duration-300 hover:border-ink"
                  aria-label="Next"
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
