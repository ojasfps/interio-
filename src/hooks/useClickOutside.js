import { useEffect } from 'react'

/**
 * Calls `handler` when a click/touch lands outside `ref`, or when Escape is
 * pressed. Used by the portfolio filter dropdown.
 */
export function useClickOutside(ref, handler, active = true) {
  useEffect(() => {
    if (!active) return

    const onPointer = (e) => {
      if (ref.current && !ref.current.contains(e.target)) handler()
    }
    const onKey = (e) => {
      if (e.key === 'Escape') handler()
    }

    document.addEventListener('mousedown', onPointer)
    document.addEventListener('touchstart', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('touchstart', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [ref, handler, active])
}
