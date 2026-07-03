import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { MotionConfig } from 'framer-motion'
import { Routes, Route, useLocation } from 'react-router-dom'
import ScrollProgress from '@/components/ScrollProgress'
import ScrollManager from '@/components/ScrollManager'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Home from '@/pages/Home'
import RoomDetail from '@/pages/RoomDetail'
import NotFound from '@/pages/NotFound'
import { SEO } from '@/data/site'

export default function App() {
  const location = useLocation()

  // Keep the browser tab title + description in sync with site.config.js
  useEffect(() => {
    document.title = SEO.title
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', SEO.description)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink antialiased">
        <ScrollProgress />
        <ScrollManager />
        <Navbar />

        <main>
          <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/spaces/:slug" element={<RoomDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
