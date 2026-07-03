import Reveal from '@/components/Reveal'
import Container from '@/components/Container'
import Eyebrow from '@/components/Eyebrow'
import FadeImage from '@/components/FadeImage'
import { ArrowUpRight } from 'lucide-react'
import { FEATURED_PROJECTS } from '@/data/projects'

function FeatureRow({ project, reversed }) {
  return (
    <article className="grid grid-cols-1 items-center gap-y-8 lg:grid-cols-12 lg:gap-x-16">
      {/* Image */}
      <Reveal
        className={[
          'lg:col-span-7',
          reversed ? 'lg:order-2 lg:col-start-6' : 'lg:order-1',
        ].join(' ')}
      >
        <a href="#portfolio" className="zoom-parent group relative block aspect-[16/11] overflow-hidden">
          <FadeImage
            id={project.image}
            alt={`${project.title} — ${project.location}`}
            width={1400}
            zoom
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
          <div className="img-veil pointer-events-none absolute inset-0" />
        </a>
      </Reveal>

      {/* Text */}
      <Reveal
        className={[
          'lg:col-span-5',
          reversed ? 'lg:order-1 lg:col-start-1' : 'lg:order-2',
        ].join(' ')}
        delay={0.1}
      >
        <div className={reversed ? 'lg:pr-6' : 'lg:pl-6'}>
          <span className="block font-serif text-numeral font-light leading-none text-line">
            {project.no}
          </span>

          <div className="mt-6 flex items-center gap-3 text-[0.68rem] font-light uppercase tracking-widest text-muted">
            <span>{project.location}</span>
            <span className="h-px w-6 bg-line" />
            <span>{project.year}</span>
          </div>

          <h3 className="mt-4 font-serif text-title text-ink">{project.title}</h3>

          <p className="mt-5 max-w-prose text-[0.95rem] leading-relaxed text-muted">
            {project.summary}
          </p>

          <div className="mt-7 flex items-center justify-between border-t border-line pt-5">
            <span className="text-[0.72rem] font-light uppercase tracking-widest text-ink/70">
              {project.scope}
            </span>
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2 text-[0.7rem] font-light uppercase tracking-widest text-ink"
            >
              View Project
              <ArrowUpRight
                strokeWidth={1.25}
                className="h-3.5 w-3.5 text-accent transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </Reveal>
    </article>
  )
}

export default function FeaturedProjects() {
  return (
    <section className="py-8 md:py-12">
      <Container>
        <Reveal className="mb-16 flex flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Selected Work</Eyebrow>
            <h2 className="mt-6 max-w-2xl font-serif text-headline text-ink">
              A practice measured in finished homes, not renderings.
            </h2>
          </div>
        </Reveal>

        <div className="space-y-24 md:space-y-38">
          {FEATURED_PROJECTS.map((project, i) => (
            <FeatureRow key={project.no} project={project} reversed={i % 2 === 1} />
          ))}
        </div>
      </Container>
    </section>
  )
}
