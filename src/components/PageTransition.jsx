import { motion } from 'framer-motion'
import { EASE_LUXE } from '@/lib/motion'

const variants = {
  initial: { opacity: 0, y: 18 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_LUXE } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.4, ease: EASE_LUXE } },
}

/**
 * Page-level transition wrapper. Used with <AnimatePresence mode="wait">
 * so the outgoing page finishes before the incoming one begins.
 * Reduced motion is handled globally by <MotionConfig reducedMotion="user">.
 */
export default function PageTransition({ children }) {
  return (
    <motion.div variants={variants} initial="initial" animate="enter" exit="exit">
      {children}
    </motion.div>
  )
}
