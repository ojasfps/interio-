import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useClickOutside } from '@/hooks/useClickOutside'
import { EASE_LUXE } from '@/lib/motion'

/**
 * Minimal custom dropdown (listbox pattern). Sharp corners, hairline border,
 * gold active tick — consistent with the rest of the site.
 */
export default function FilterDropdown({ options, value, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useClickOutside(ref, () => setOpen(false), open)

  return (
    <div ref={ref} className="relative w-full min-w-[220px] sm:w-auto">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-8 border border-line bg-canvas px-5 py-3.5 text-left transition-colors duration-300 hover:border-ink/40"
      >
        <span className="flex items-center gap-3">
          <span className="text-[0.62rem] font-light uppercase tracking-widest text-muted">
            Filter
          </span>
          <span className="text-[0.8rem] font-light uppercase tracking-[0.18em] text-ink">
            {value}
          </span>
        </span>
        <ChevronDown
          strokeWidth={1.25}
          className={`h-4 w-4 text-muted transition-transform duration-400 ease-luxe ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EASE_LUXE }}
            className="absolute left-0 right-0 z-30 mt-2 border border-line bg-canvas"
          >
            {options.map((option) => {
              const active = option === value
              return (
                <li key={option} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(option)
                      setOpen(false)
                    }}
                    className={`flex w-full items-center gap-3 px-5 py-3 text-left text-[0.8rem] font-light uppercase tracking-[0.16em] transition-colors duration-200 hover:bg-ink/[0.03] ${
                      active ? 'text-ink' : 'text-muted'
                    }`}
                  >
                    <span
                      className={`h-px w-4 transition-colors duration-200 ${
                        active ? 'bg-accent' : 'bg-transparent'
                      }`}
                    />
                    {option}
                  </button>
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
