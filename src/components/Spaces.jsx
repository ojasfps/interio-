import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import Container from '@/components/Container'
import Eyebrow from '@/components/Eyebrow'
import Reveal from '@/components/Reveal'
import FadeImage from '@/components/FadeImage'
import { fade } from '@/lib/motion'
import { SPACES } from '@/data/site'

function SpaceCard({ space }) {
  return (
    <article className="w-[78vw] shrink-0 snap-start sm:w-[52vw] md:w-[40vw] lg:w-[30vw] xl:w-[23vw]">
      <Link
        to={`/spaces/${space.slug}`}
        aria-label={`Explore ${space.name}`}
        className="zoom-parent group relative block aspect-[3/4] overflow-hidden"
      >
        <FadeImage
          id={space.image}
          alt={`${space.name} interior by Luxe Interio`}
          width={1100}
          ar="3:4"
          zoom
          sizes="(min-width: 1280px) 23vw, (min-width: 1024px) 30vw, (min-width: 640px) 52vw, 78vw"
        />
        <div className="img-veil-strong pointer-events-none absolute inset-0" />

        {/* Index */}
        <span className="absolute left-5 top-5 font-serif text-lg text-canvas/80">{space.no}</span>

        {/* Label */}
        <div className="absolute inset-x-5 bottom-5 text-canvas">
          <h3 className="font-serif text-[1.7rem] leading-none md:text-3xl">{space.name}</h3>
          <p className="mt-3 max-w-[22ch] text-[0.82rem] font-light leading-snug text-canvas/75">
            {space.tagline}
          </p>

          {/* Explore affordance — always visible on touch, reveals on hover on desktop */}
          <span className="mt-4 inline-flex items-center gap-2 text-[0.62rem] font-light uppercase tracking-widest text-canvas/85 transition-all duration-500 ease-luxe md:translate-y-1 md:text-canvas/0 md:group-hover:translate-y-0 md:group-hover:text-canvas/90">
            Explore
            <ArrowUpRight
              strokeWidth={1.25}
              className="h-3.5 w-3.5 text-accent transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </Link>
    </article>
  )
}

export default function Spaces() {
  const trackRef = useRef(null)

  const scrollByAmount = (dir) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.78, behavior: 'smooth' })
  }

  return (
    <section id="spaces" className="py-20 md:py-30 lg:py-38">
      <Container>
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Spaces</Eyebrow>
            <h2 className="mt-6 max-w-xl font-serif text-headline text-ink">
              Every room, considered on its own terms.
            </h2>
            <p className="mt-6 max-w-prose text-[0.95rem] leading-relaxed text-muted">
              From the living room to the last wardrobe, each space is designed as a complete idea —
              then composed so the whole home speaks in one voice.
            </p>
          </div>

          {/* Desktop controls */}
          <div className="hidden shrink-0 gap-2 md:flex">
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              aria-label="Previous spaces"
              className="flex h-12 w-12 items-center justify-center border border-line text-ink transition-colors duration-300 hover:border-ink"
            >
              <ArrowLeft strokeWidth={1.25} className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              aria-label="Next spaces"
              className="flex h-12 w-12 items-center justify-center border border-line text-ink transition-colors duration-300 hover:border-ink"
            >
              <ArrowRight strokeWidth={1.25} className="h-4 w-4" />
            </button>
          </div>
        </Reveal>
      </Container>

      {/* Horizontal gallery — full-bleed so cards peek at the screen edge */}
      <Reveal variants={fade} className="mt-12 md:mt-16">
        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label="Spaces gallery — scroll horizontally"
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:px-8 md:gap-6 lg:px-12"
        >
          {SPACES.map((space) => (
            <SpaceCard key={space.slug} space={space} />
          ))}
          {/* Trailing spacer so the last card can snap fully into view */}
          <div aria-hidden className="w-2 shrink-0 sm:w-4 lg:w-8" />
        </div>

        {/* Mobile hint */}
        <Container>
          <p className="mt-6 text-[0.66rem] font-light uppercase tracking-widest text-muted md:hidden">
            Swipe to explore · tap a room
          </p>
        </Container>
      </Reveal>
    </section>
  )
}
