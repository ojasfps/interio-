import Container from '@/components/Container'
import Eyebrow from '@/components/Eyebrow'
import Reveal from '@/components/Reveal'
import FadeImage from '@/components/FadeImage'
import { ArrowUpRight } from 'lucide-react'
import { staggerItem } from '@/lib/motion'
import { JOURNAL_POSTS } from '@/data/journal'

function JournalCard({ post }) {
  return (
    <Reveal variants={staggerItem} as="article">
      <a href="#journal" className="group block">
        <div className="zoom-parent relative aspect-[3/4] overflow-hidden">
          <FadeImage
            id={post.image}
            alt={post.title}
            width={900}
            ar="3:4"
            zoom
            sizes="(min-width: 768px) 32vw, 100vw"
          />
        </div>

        <div className="mt-6">
          <div className="flex items-center gap-3 text-[0.64rem] font-light uppercase tracking-widest text-muted">
            <span className="text-accent">{post.category}</span>
            <span className="h-px w-5 bg-line" />
            <span>{post.date}</span>
          </div>

          <h3 className="mt-4 font-serif text-2xl text-ink transition-colors duration-300 group-hover:text-ink/70 md:text-[1.75rem]">
            {post.title}
          </h3>

          <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{post.excerpt}</p>

          <div className="mt-5 flex items-center gap-2 text-[0.66rem] font-light uppercase tracking-widest text-ink">
            Read Essay
            <ArrowUpRight
              strokeWidth={1.25}
              className="h-3.5 w-3.5 text-accent transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
        </div>
      </a>
    </Reveal>
  )
}

export default function Journal() {
  return (
    <section id="journal" className="py-20 md:py-30 lg:py-38">
      <Container>
        <Reveal className="mb-16 flex flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Journal</Eyebrow>
            <h2 className="mt-6 max-w-xl font-serif text-headline text-ink">
              Notes on material, light and living well.
            </h2>
          </div>
          <a
            href="#journal"
            className="group hidden items-center gap-2 text-[0.7rem] font-light uppercase tracking-widest text-ink md:inline-flex"
          >
            All Essays
            <ArrowUpRight
              strokeWidth={1.25}
              className="h-3.5 w-3.5 text-accent transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-3">
          {JOURNAL_POSTS.map((post) => (
            <JournalCard key={post.id} post={post} />
          ))}
        </div>
      </Container>
    </section>
  )
}
