import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'

/**
 * A hairline gold progress bar pinned to the very top of the viewport.
 * A quiet premium detail; disabled under reduced-motion.
 */
export default function ScrollProgress() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  if (reduce) return null

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-accent"
      style={{ scaleX }}
    />
  )
}
