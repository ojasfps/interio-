import { useParams, Link, Navigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import PageTransition from '@/components/PageTransition'
import Container from '@/components/Container'
import Eyebrow from '@/components/Eyebrow'
import Reveal from '@/components/Reveal'
import FadeImage from '@/components/FadeImage'
import ConsultationCTA from '@/components/ConsultationCTA'
import { EASE_LUXE } from '@/lib/motion'
import { getSpaceBySlug, getAdjacentSpaces } from '@/data/site'

function RoomHero({ space }) {
  const reduce = useReducedMotion()
  const words = space.name.split(' ')

  return (
    <div className="relative isolate h-[68vh] min-h-[440px] w-full overflow-hidden md:h-[78vh]">
      {/* Cinematic image — slow scale-in on load */}
      <motion.div
        className="absolute inset-0 -z-10"
        initial={reduce ? false : { scale: 1.12 }}
        animate={reduce ? undefined : { scale: 1 }}
        transition={{ duration: 1.8, ease: EASE_LUXE }}
      >
        <FadeImage
          id={space.image}
          alt={`${space.name} interior by Luxe Interio`}
          width={2000}
          loading="eager"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal/45" />
        <div className="img-veil-strong absolute inset-0" />
      </motion.div>

      {/* Title block */}
      <Container className="flex h-full flex-col justify-end pb-12 md:pb-16">
        <motion.p
          className="mb-5 flex items-center gap-3 text-[0.66rem] font-light uppercase tracking-widest text-canvas/70"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: EASE_LUXE }}
        >
          <span className="text-canvas">Spaces</span>
          <span className="h-px w-6 bg-canvas/50" />
          <span>{space.no}</span>
        </motion.p>

        <h1 className="font-serif text-display font-light text-canvas">
          {words.map((word, i) => (
            <span key={word} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: '110%' }}
                animate={reduce ? undefined : { y: '0%' }}
                transition={{ delay: 0.25 + i * 0.1, duration: 0.9, ease: EASE_LUXE }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-5 max-w-xl text-base font-light leading-relaxed text-canvas/80"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.9, ease: EASE_LUXE }}
        >
          {space.tagline}
        </motion.p>
      </Container>
    </div>
  )
}

export default function RoomDetail() {
  const { slug } = useParams()
  const space = getSpaceBySlug(slug)

  // Unknown slug → send to home.
  if (!space) return <Navigate to="/" replace />

  const { prev, next } = getAdjacentSpaces(slug)

  return (
    <PageTransition>
      <article>
        <RoomHero space={space} />

        {/* Back link */}
        <Container className="pt-10">
          <Link
            to="/#spaces"
            className="group inline-flex items-center gap-2 text-[0.68rem] font-light uppercase tracking-widest text-muted transition-colors duration-300 hover:text-ink"
          >
            <ArrowLeft
              strokeWidth={1.25}
              className="h-3.5 w-3.5 transition-transform duration-500 ease-luxe group-hover:-translate-x-0.5"
            />
            All Spaces
          </Link>
        </Container>

        {/* Intro — lead + body */}
        <Container className="py-16 md:py-24">
          <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow>{space.name}</Eyebrow>
              <p className="mt-6 font-serif text-title font-light text-ink">{space.lead}</p>
            </Reveal>

            <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
              <div className="space-y-6">
                {space.description.map((para, i) => (
                  <p key={i} className="text-[0.98rem] leading-relaxed text-muted">
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>

        {/* Feature image + approach list */}
        <Container className="pb-16 md:pb-24">
          <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-16">
            <Reveal className="lg:col-span-7">
              <div className="zoom-parent relative aspect-[4/3] overflow-hidden">
                <FadeImage
                  id={space.gallery[0]}
                  alt={`${space.name} detail`}
                  width={1400}
                  zoom
                  sizes="(min-width: 1024px) 58vw, 100vw"
                />
                <div className="img-veil pointer-events-none absolute inset-0" />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={0.1}>
              <p className="text-[0.66rem] font-light uppercase tracking-widest text-muted">
                The Approach
              </p>
              <ul className="mt-8">
                {space.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-4 border-t border-line py-4 last:border-b"
                  >
                    <span className="h-px w-5 shrink-0 bg-accent" />
                    <span className="font-serif text-lg text-ink md:text-xl">{feature}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>

        {/* Second gallery image — full width */}
        <div className="zoom-parent relative aspect-[16/10] w-full overflow-hidden md:aspect-[21/9]">
          <FadeImage
            id={space.gallery[1]}
            alt={`${space.name} — full view`}
            width={2000}
            zoom
            sizes="100vw"
          />
          <div className="img-veil pointer-events-none absolute inset-0" />
        </div>

        {/* Prev / Next navigator */}
        <Container className="py-16 md:py-24">
          <div className="grid grid-cols-1 gap-px overflow-hidden border border-line sm:grid-cols-2">
            <RoomNavLink space={prev} direction="prev" />
            <RoomNavLink space={next} direction="next" />
          </div>
        </Container>

        <ConsultationCTA />
      </article>
    </PageTransition>
  )
}

function RoomNavLink({ space, direction }) {
  const isNext = direction === 'next'
  return (
    <Link
      to={`/spaces/${space.slug}`}
      className={`group relative flex flex-col gap-3 bg-canvas p-8 transition-colors duration-500 ease-luxe hover:bg-[#F6F5F2] md:p-12 ${
        isNext ? 'sm:items-end sm:text-right' : ''
      }`}
    >
      <span
        className={`flex items-center gap-2 text-[0.64rem] font-light uppercase tracking-widest text-muted ${
          isNext ? 'sm:flex-row-reverse' : ''
        }`}
      >
        {isNext ? (
          <ArrowRight strokeWidth={1.25} className="h-3.5 w-3.5" />
        ) : (
          <ArrowLeft strokeWidth={1.25} className="h-3.5 w-3.5" />
        )}
        {isNext ? 'Next Space' : 'Previous Space'}
      </span>
      <span className="font-serif text-3xl text-ink transition-colors duration-300 group-hover:text-ink/70 md:text-4xl">
        {space.name}
      </span>
    </Link>
  )
}
