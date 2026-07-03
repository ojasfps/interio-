import Reveal from '@/components/Reveal'
import Container from '@/components/Container'
import { TRUST_STATS, SERVICE_AREAS } from '@/data/site'

export default function TrustStrip() {
  return (
    <section className="mt-24 md:mt-32">
      <Container>
        <div className="hairline" />
        <div className="grid grid-cols-1 gap-y-12 py-14 md:grid-cols-12 md:items-center md:gap-x-8">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-8 md:col-span-5">
            {TRUST_STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <p className="font-serif text-5xl text-ink md:text-6xl">{stat.value}</p>
                <p className="mt-2 text-[0.7rem] font-light uppercase tracking-widest text-muted">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Divider */}
          <div className="hidden md:col-span-1 md:block">
            <div className="mx-auto h-16 w-px bg-line" />
          </div>

          {/* Service areas */}
          <Reveal className="md:col-span-6" delay={0.16}>
            <p className="mb-5 text-[0.7rem] font-light uppercase tracking-widest text-muted">
              Serving across Ranchi
            </p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {SERVICE_AREAS.map((area) => (
                <li
                  key={area}
                  className="font-serif text-2xl text-ink/90 transition-colors duration-300 hover:text-ink md:text-[1.75rem]"
                >
                  {area}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div className="hairline" />
      </Container>
    </section>
  )
}
