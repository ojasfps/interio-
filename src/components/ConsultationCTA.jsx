import { motion, useReducedMotion } from 'framer-motion'
import FadeImage from '@/components/FadeImage'
import { EASE_LUXE, VIEWPORT } from '@/lib/motion'
import { CONTACT } from '@/data/site'

export default function ConsultationCTA() {
  const reduce = useReducedMotion()

  return (
    <section id="contact" className="relative isolate overflow-hidden">
      {/* Background */}
      <div className="zoom-parent absolute inset-0 -z-10">
        <FadeImage
          id="photo-1618219908412-a29a1bb7b86e"
          alt="Serene, light-filled living space with natural materials"
          width={2000}
          sizes="100vw"
          className="scale-105"
        />
        <div className="absolute inset-0 bg-charcoal/70" />
      </div>

      <div className="mx-auto max-w-editorial px-6 py-24 text-center sm:px-8 md:py-30 lg:px-12 lg:py-38">
        <motion.p
          className="text-eyebrow font-light uppercase tracking-widest text-canvas/70"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.8, ease: EASE_LUXE }}
        >
          Book a Consultation
        </motion.p>

        <motion.h2
          className="mx-auto mt-8 max-w-4xl font-serif text-display font-light text-canvas"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 1, ease: EASE_LUXE, delay: 0.08 }}
        >
          Let's create your forever home.
        </motion.h2>

        <motion.p
          className="mx-auto mt-6 max-w-xl text-[0.98rem] leading-relaxed text-canvas/70"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.9, ease: EASE_LUXE, delay: 0.16 }}
        >
          Tell us about your home and how you want to live in it. We take on a limited number of
          residences each year across Ranchi.
        </motion.p>

        <motion.div
          className="mt-12 flex flex-col items-center gap-8"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.9, ease: EASE_LUXE, delay: 0.24 }}
        >
          <a
            href={CONTACT.emailHref}
            className="inline-flex items-center justify-center bg-canvas px-10 py-5 text-[0.72rem] font-light uppercase tracking-widest text-ink transition-all duration-500 ease-luxe hover:bg-accent hover:text-ink"
          >
            Begin the Conversation
          </a>

          <div className="flex flex-col items-center gap-2 text-canvas/80 sm:flex-row sm:gap-8">
            <a
              href={CONTACT.phoneHref}
              className="text-[0.74rem] font-light uppercase tracking-widest transition-colors duration-300 hover:text-canvas"
            >
              {CONTACT.phone}
            </a>
            <span className="hidden h-px w-6 bg-canvas/30 sm:block" />
            <a
              href={CONTACT.emailHref}
              className="text-[0.74rem] font-light uppercase tracking-widest transition-colors duration-300 hover:text-canvas"
            >
              {CONTACT.email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
