import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/* Muted looping video that only plays while on screen (saves data + battery). */
export default function InViewVideo({ src, style, className, label }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduce) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {})
      else el.pause()
    }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [reduce])

  return (
    <video
      ref={ref} src={src} muted loop playsInline preload="metadata"
      className={className} style={style}
      aria-label={label} aria-hidden={label ? undefined : true}
    />
  )
}
