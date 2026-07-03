import PageTransition from '@/components/PageTransition'
import Hero from '@/components/Hero'
import TrustStrip from '@/components/TrustStrip'
import Philosophy from '@/components/Philosophy'
import Spaces from '@/components/Spaces'
import FeaturedProjects from '@/components/FeaturedProjects'
import Portfolio from '@/components/Portfolio'
import Process from '@/components/Process'
import Testimonials from '@/components/Testimonials'
import Journal from '@/components/Journal'
import ConsultationCTA from '@/components/ConsultationCTA'

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <TrustStrip />
      <Philosophy />
      <Spaces />
      <FeaturedProjects />
      <Portfolio />
      <Process />
      <Testimonials />
      <Journal />
      <ConsultationCTA />
    </PageTransition>
  )
}
