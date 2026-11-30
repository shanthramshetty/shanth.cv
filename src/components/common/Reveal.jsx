import { motion, useReducedMotion } from 'framer-motion'
import { EASE_OUT } from '../../config/motion'

/** Fade-and-rise on first scroll into view. Renders a plain element when motion is reduced. */
export default function Reveal({ children, delay = 0, as = 'div', className, style }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  if (reduce) return <Tag className={className} style={style}>{children}</Tag>
  return (
    <Tag
      className={className} style={style}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: EASE_OUT }}
    >
      {children}
    </Tag>
  )
}
