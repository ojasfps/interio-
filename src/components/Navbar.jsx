import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logoLight from '@/assets/logo-light.png'
import { NAV_LINKS } from '@/data/site'
import { useScrolled } from '@/hooks/useScrolled'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { EASE_LUXE } from '@/lib/motion'

export default function Navbar() {
  const scrolled = useScrolled(24)
  const [open, setOpen] = useState(false)
  useLockBodyScroll(open)

  const { pathname } = useLocation()
  const navigate = useNavigate()
  const close = () => setOpen(false)

  // Navigate to a section from any page. On home, smooth-scroll directly;
  // elsewhere, route home with the hash and let ScrollManager handle it.
  const goToSection = (hash) => (e) => {
    e.preventDefault()
    close()
    if (pathname !== '/') {
      navigate('/' + hash)
      return
    }
    const el = document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <header
        className={[
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxe',
          scrolled
            ? 'border-b border-line bg-canvas/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-canvas/0',
        ].join(' ')}
      >
        <nav className="mx-auto flex max-w-editorial items-center justify-between px-6 sm:px-8 lg:px-12">
          {/* Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center py-5 transition-opacity duration-300 hover:opacity-70"
            aria-label="Luxe Interio — home"
          >
            <img
              src={logoLight}
              alt="Luxe Interio"
              className={[
                'w-auto transition-all duration-500 ease-luxe',
                scrolled ? 'h-6 md:h-7' : 'h-7 md:h-8',
              ].join(' ')}
            />
          </Link>

          {/* Center links (desktop) */}
          <ul className="hidden items-center gap-7 lg:flex xl:gap-10">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={'/' + link.href} onClick={goToSection(link.href)} className="nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA (desktop) */}
          <div className="hidden lg:block">
            <a
              href="/#contact"
              onClick={goToSection('#contact')}
              className="group inline-flex items-center bg-button px-6 py-3.5 text-[0.68rem] font-light uppercase tracking-widest text-canvas transition-all duration-500 ease-luxe hover:bg-ink"
            >
              Book Consultation
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 py-5 text-[0.68rem] font-light uppercase tracking-widest lg:hidden"
            aria-label="Open menu"
          >
            <Menu strokeWidth={1.25} className="h-5 w-5" />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-canvas lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_LUXE }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 sm:px-8">
              <Link to="/" onClick={close}>
                <img src={logoLight} alt="Luxe Interio" className="h-7 w-auto py-5" />
              </Link>
              <button
                type="button"
                onClick={close}
                className="flex items-center gap-2 py-5 text-[0.68rem] font-light uppercase tracking-widest"
                aria-label="Close menu"
              >
                <X strokeWidth={1.25} className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-10 sm:px-8">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.07 * i + 0.1, duration: 0.6, ease: EASE_LUXE }}
                  >
                    <a
                      href={'/' + link.href}
                      onClick={goToSection(link.href)}
                      className="block border-b border-line py-4 font-serif text-3xl text-ink"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <a
                href="/#contact"
                onClick={goToSection('#contact')}
                className="mt-8 inline-flex w-full shrink-0 items-center justify-center bg-button px-6 py-5 text-[0.7rem] font-light uppercase tracking-widest text-canvas"
              >
                Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
