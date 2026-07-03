import { useState } from 'react'
import { unsplash, IMAGE_FALLBACK } from '@/lib/images'

/**
 * Responsive image built on the Unsplash helper. Fades in on load, degrades to
 * a warm neutral tone if the source ever fails, and supports the `.zoom-media`
 * hover treatment when its parent carries `.zoom-parent`.
 *
 * @param {string} id     Unsplash photo id
 * @param {string} alt    required alt text
 * @param {number} width  target render width
 * @param {string} ar     optional hard aspect ratio, e.g. "4:5"
 * @param {boolean} zoom  enable slow hover zoom
 */
export default function FadeImage({
  id,
  alt,
  width = 1600,
  ar,
  zoom = false,
  className = '',
  sizes = '100vw',
  loading = 'lazy',
}) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  const src = failed ? IMAGE_FALLBACK : unsplash(id, { w: width, ar })

  return (
    <img
      src={src}
      alt={alt}
      sizes={sizes}
      loading={loading}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => {
        setFailed(true)
        setLoaded(true)
      }}
      className={[
        zoom ? 'zoom-media' : 'h-full w-full object-cover',
        'transition-opacity duration-1000 ease-luxe',
        loaded ? 'opacity-100' : 'opacity-0',
        className,
      ].join(' ')}
    />
  )
}
