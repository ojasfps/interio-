import { motion, useReducedMotion } from 'framer-motion'
import Container from '@/components/Container'
import Eyebrow from '@/components/Eyebrow'
import Reveal from '@/components/Reveal'
import { EASE_LUXE, VIEWPORT } from '@/lib/motion'
import { PROCESS_STEPS } from '@/data/site'

function Step({ step, isLast }) {
  return (
    <div className="relative grid grid-cols-[auto_1fr] gap-x-8 pb-16 last:pb-0 md:gap-x-14">
      {/* Marker column */}
      <div className="relative flex flex-col items-center">
        <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-line bg-canvas font-serif text-xl text-ink">
          {step.no}
        </span>
        {/* Connector handled by parent line */}
      </div>

      {/* Content */}
      <div className={isLast ? '' : 'pb-2'}>
        <h3 className="font-serif text-title text-ink">{step.title}</h3>
        <p className="mt-3 max-w-prose text-[0.95rem] leading-relaxed text-muted">{step.body}</p>
      </div>
    </div>
  )
}

export default function Process() {
  const reduce = useReducedMotion()

  return (
    <section id="process" className="border-y border-line bg-[#F6F5F2] py-20 md:py-30 lg:py-38">
      <Container>
        <div className="grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-16">
          {/* Intro */}
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>Process</Eyebrow>
              <h2 className="mt-6 font-serif text-headline text-ink">
                Five deliberate steps, from first visit to first evening.
              </h2>
              <p className="mt-6 max-w-prose text-[0.95rem] leading-relaxed text-muted">
                A single team carries your home from consultation to completion — no handoffs, no
                dilution of the original idea.
              </p>
            </Reveal>
          </div>

          {/* Timeline */}
          <div className="relative lg:col-span-7 lg:col-start-6">
            {/* Drawn vertical line */}
            <motion.span
              aria-hidden
              className="absolute left-7 top-7 w-px origin-top bg-line"
              style={{ height: 'calc(100% - 3.5rem)' }}
              initial={reduce ? false : { scaleY: 0 }}
              whileInView={reduce ? undefined : { scaleY: 1 }}
              viewport={VIEWPORT}
              transition={{ duration: 1.4, ease: EASE_LUXE }}
            />

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.14 } },
              }}
            >
              {PROCESS_STEPS.map((step, i) => (
                <motion.div
                  key={step.no}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_LUXE } },
                  }}
                >
                  <Step step={step} isLast={i === PROCESS_STEPS.length - 1} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}
