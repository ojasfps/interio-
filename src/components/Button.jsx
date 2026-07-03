import { ArrowUpRight } from 'lucide-react'

/**
 * Luxury button. Renders as an <a> when `href` is given, otherwise a <button>.
 * Variants: "solid" (black) | "ghost" (outline). Sharp corners by design.
 */
export default function Button({
  children,
  href,
  onClick,
  variant = 'solid',
  arrow = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const base = variant === 'ghost' ? 'btn-ghost' : 'btn-solid'
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.25}
        />
      )}
    </>
  )

  const classes = `group ${base} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {content}
    </button>
  )
}
