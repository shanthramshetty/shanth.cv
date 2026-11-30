import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/* A small signal-coloured dot that trails the pointer and opens into a
   soft ring over anything clickable. Only on fine pointers, never with reduced motion. */
export default function Cursor() {
  const [enabled] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)
  const [down, setDown] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })

  useEffect(() => {
    if (!enabled) return
    const move = e => {
      x.set(e.clientX); y.set(e.clientY)
      setVisible(true)
      setHover(!!e.target.closest?.('a, button, [role="button"], .slide'))
    }
    const leave = () => setVisible(false)
    const press = () => setDown(true)
    const release = () => setDown(false)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', release)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <motion.div
      className={hover ? 'cursor is-hover' : 'cursor'} aria-hidden="true"
      style={{ x: sx, y: sy }}
      animate={{
        width: hover ? 46 : 12, height: hover ? 46 : 12,
        opacity: visible ? 1 : 0,
        scale: down ? 0.8 : 1,
      }}
      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
    />
  )
}
