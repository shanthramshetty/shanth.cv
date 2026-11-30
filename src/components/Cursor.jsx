import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/* A small signal-coloured square that trails the pointer and grows over
   anything clickable. Only on fine pointers, never with reduced motion. */
export default function Cursor() {
  const [enabled] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })

  useEffect(() => {
    if (!enabled) return
    const move = e => {
      x.set(e.clientX + 14); y.set(e.clientY + 14)
      setVisible(true)
      setHover(!!e.target.closest?.('a, button, [role="button"], .slide'))
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <motion.div
      className="cursor" aria-hidden="true"
      style={{ x: sx, y: sy }}
      animate={{ scale: hover ? 1.9 : 1, opacity: visible ? 1 : 0, rotate: hover ? 45 : 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
    />
  )
}
