import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Container from '@/components/Container'
import Eyebrow from '@/components/Eyebrow'
import Reveal from '@/components/Reveal'
import FadeImage from '@/components/FadeImage'
import FilterDropdown from '@/components/FilterDropdown'
import { EASE_LUXE } from '@/lib/motion'
import { PORTFOLIO_PROJECTS, LOCATIONS } from '@/data/projects'

function PortfolioItem({ project, index }) {
  // Editorial rhythm: nudge alternate columns down on large screens.
  const offset = index % 2 === 1 ? 'lg:mt-24' : ''

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.6, ease: EASE_LUXE }}
      className={offset}
    >
      <a href="#contact" className="zoom-parent group relative block aspect-[4/5] overflow-hidden">
        <FadeImage
          id={project.image}
          alt={`${project.title} — ${project.location}`}
          width={1100}
          ar="4:5"
          zoom
          sizes="(min-width: 1024px) 46vw, 100vw"
        />
        <div className="img-veil pointer-events-none absolute inset-0" />
        <span className="absolute right-5 top-5 bg-canvas/90 px-3 py-1.5 text-[0.58rem] font-light uppercase tracking-widest text-ink backdrop-blur-sm">
          {project.tier}
        </span>
      </a>

      <div className="mt-6 flex items-start justify-between gap-6 border-t border-line pt-5">
        <div>
          <h3 className="font-serif text-2xl text-ink md:text-[1.75rem]">{project.title}</h3>
          <p className="mt-2 text-[0.68rem] font-light uppercase tracking-widest text-muted">
            {project.location}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[0.72rem] font-light uppercase tracking-widest text-ink/80">
            {project.typology}
          </p>
          <p className="mt-2 text-[0.68rem] font-light uppercase tracking-widest text-muted">
            {project.area}
          </p>
        </div>
      </div>
    </motion.article>
  )
}

export default function Portfolio() {
  const [filter, setFilter] = useState('All')
  const reduce = useReducedMotion()

  const filtered = useMemo(() => {
    if (filter === 'All') return PORTFOLIO_PROJECTS
    return PORTFOLIO_PROJECTS.filter((p) => p.location === filter)
  }, [filter])

  return (
    <section id="portfolio" className="py-20 md:py-30 lg:py-38">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <Eyebrow>Portfolio</Eyebrow>
            <h2 className="mt-6 max-w-xl font-serif text-headline text-ink">
              Completed projects in Ranchi.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <FilterDropdown options={LOCATIONS} value={filter} onChange={setFilter} />
          </Reveal>
        </div>

        {/* Grid */}
        <motion.div
          layout={!reduce}
          className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 md:mt-24 md:gap-x-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <PortfolioItem key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <p className="mt-20 text-center font-serif text-2xl text-muted">
            No projects in this location yet — the next one may be yours.
          </p>
        )}
      </Container>
    </section>
  )
}
