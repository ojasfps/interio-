import { Link } from 'react-router-dom'
import PageTransition from '@/components/PageTransition'
import Container from '@/components/Container'

export default function NotFound() {
  return (
    <PageTransition>
      <Container className="flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-8 font-serif text-display font-light text-ink">Page not found.</h1>
        <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-muted">
          The page you’re looking for may have been moved. Let’s take you back home.
        </p>
        <Link
          to="/"
          className="mt-10 inline-flex items-center justify-center bg-button px-8 py-4 text-[0.7rem] font-light uppercase tracking-widest text-canvas transition-all duration-500 ease-luxe hover:bg-ink"
        >
          Return Home
        </Link>
      </Container>
    </PageTransition>
  )
}
