import Reveal from '@/components/Reveal'
import Container from '@/components/Container'
import Eyebrow from '@/components/Eyebrow'
import { PHILOSOPHY } from '@/data/site'

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-20 md:py-30 lg:py-38">
      <Container>
        <Reveal>
          <Eyebrow>{PHILOSOPHY.eyebrow}</Eyebrow>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-16">
          {/* The statement */}
          <Reveal className="lg:col-span-8" delay={0.05}>
            <blockquote className="hang-quote font-serif text-quote font-light text-ink">
              <span className="text-accent">“</span>
              {PHILOSOPHY.quote}
            </blockquote>
          </Reveal>

          {/* Supporting copy */}
          <Reveal className="lg:col-span-4 lg:pt-3" delay={0.15}>
            <div className="space-y-6 lg:border-l lg:border-line lg:pl-8">
              {PHILOSOPHY.body.map((para, i) => (
                <p key={i} className="text-[0.95rem] leading-relaxed text-muted">
                  {para}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
