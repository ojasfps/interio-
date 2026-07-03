import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * On navigation:
 *  - if the URL has a hash (e.g. /#portfolio), smooth-scroll to that section
 *  - otherwise, jump to the top of the new page
 * Placed inside the Router, renders nothing.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Defer until the target page has painted.
      const id = hash.slice(1)
      requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
      return
    }
    window.scrollTo({ top: 0, left: 0 })
  }, [pathname, hash])

  return null
}
