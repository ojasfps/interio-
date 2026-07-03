import { motion, useReducedMotion } from 'framer-motion'
import { rise, VIEWPORT } from '@/lib/motion'

/**
 * Wraps children in a scroll-triggered reveal. Respects prefers-reduced-motion
 * (falls back to a plain, instantly-visible element). Pass a custom `variants`
 * object to override the default rise, and `delay` to offset the transition.
 */
export default function Reveal({
  children,
  variants = rise,
  delay = 0,
  as = 'div',
  className = '',
  ...rest
}) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] || motion.div

  if (reduce) {
    const Tag = as
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      transition={{ delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
