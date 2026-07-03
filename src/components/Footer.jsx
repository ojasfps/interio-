import logoDark from '@/assets/logo-dark.png'
import { NAV_LINKS, SOCIALS, CONTACT, BRAND } from '@/data/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-charcoal text-canvas">
      <div className="mx-auto max-w-editorial px-6 sm:px-8 lg:px-12">
        {/* Top */}
        <div className="grid grid-cols-1 gap-y-14 py-20 md:grid-cols-12 md:gap-x-8 md:py-24">
          {/* Brand */}
          <div className="md:col-span-5">
            <img src={logoDark} alt="Luxe Interio" className="h-9 w-auto" />
            <p className="mt-8 max-w-xs font-serif text-2xl font-light leading-snug text-canvas/90">
              {BRAND.tagline}
            </p>
          </div>

          {/* Navigate */}
          <div className="md:col-span-3 md:col-start-7">
            <p className="text-[0.64rem] font-light uppercase tracking-widest text-canvas/40">
              Navigate
            </p>
            <ul className="mt-6 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={'/' + link.href}
                    className="text-[0.82rem] font-light uppercase tracking-[0.18em] text-canvas/70 transition-colors duration-300 hover:text-canvas"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio */}
          <div className="md:col-span-3">
            <p className="text-[0.64rem] font-light uppercase tracking-widest text-canvas/40">
              Studio
            </p>
            <address className="mt-6 space-y-1 not-italic text-[0.82rem] font-light leading-relaxed text-canvas/70">
              {CONTACT.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
            <div className="mt-5 space-y-1 text-[0.82rem] font-light">
              <a
                href={CONTACT.phoneHref}
                className="block text-canvas/70 transition-colors duration-300 hover:text-canvas"
              >
                {CONTACT.phone}
              </a>
              <a
                href={CONTACT.emailHref}
                className="block text-canvas/70 transition-colors duration-300 hover:text-canvas"
              >
                {CONTACT.email}
              </a>
            </div>
            <p className="mt-5 text-[0.72rem] font-light uppercase tracking-widest text-canvas/40">
              {CONTACT.hours}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-canvas/10" />

        {/* Bottom */}
        <div className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          <p className="text-[0.68rem] font-light uppercase tracking-widest text-canvas/40">
            © {year} {BRAND.name} · {BRAND.city}, {BRAND.region}
          </p>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[0.68rem] font-light uppercase tracking-widest text-canvas/50 transition-colors duration-300 hover:text-canvas"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
