import { useEffect } from 'react'

/**
 * Locks body scroll while `locked` is true (mobile menu overlay).
 * Restores the previous overflow value on cleanup.
 */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
    }
  }, [locked])
}
