import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { EASE_OUT } from '../../config/motion'

const gutterFor = width => (width < 520 ? 44 : 84) // life-line column width, px
const KIND_LABEL = { start: 'Start', up: 'High', down: 'Low', turn: 'Turning point', now: 'Now' }

/**
 * A narrative timeline. A single "life line" runs down the left, bending
 * toward the right for highs and back for lows, and draws itself as the
 * reader scrolls. Node positions are measured from the rendered chapters so
 * the line always meets each one, at any screen size.
 */
export default function Journey({ chapters }) {
  const reduce = useReducedMotion()
  const wrapRef = useRef(null)
  const nodeRefs = useRef([])
  const [geo, setGeo] = useState({ d: '', points: [], height: 0, gutter: 84 })

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start 75%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  // Measure each chapter's node and build a smooth path through them.
  useLayoutEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const levels = chapters.map(c => c.level)
    const min = Math.min(...levels), max = Math.max(...levels)

    const measure = () => {
      const gutter = gutterFor(wrap.offsetWidth)
      const xFor = level => 12 + ((level - min) / (max - min || 1)) * (gutter - 24)
      const top = wrap.getBoundingClientRect().top
      const points = nodeRefs.current.map((el, i) => {
        const r = el.getBoundingClientRect()
        return { x: xFor(chapters[i].level), y: r.top - top + 14 }
      })
      if (!points.length) return
      let d = `M ${points[0].x} 0 L ${points[0].x} ${points[0].y}`
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i]
        const midY = (a.y + b.y) / 2
        d += ` C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y}`
      }
      setGeo({ d, points, height: wrap.offsetHeight, gutter })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(wrap)
    return () => ro.disconnect()
  }, [chapters])

  return (
    <div className="journey" ref={wrapRef} style={{ '--gutter': `${geo.gutter}px` }}>
      <svg className="journey-line" width={geo.gutter} height={geo.height} aria-hidden="true">
        <path d={geo.d} className="journey-path-bg" />
        <motion.path d={geo.d} className="journey-path" style={reduce ? undefined : { pathLength: progress }} />
        {geo.points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={chapters[i].kind === 'now' ? 7 : 5}
            className={`journey-node journey-node-${chapters[i].kind}`} />
        ))}
      </svg>

      <ol className="journey-list">
        {chapters.map((c, i) => (
          <motion.li
            key={c.title}
            className="journey-chapter"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
          >
            <span ref={el => { nodeRefs.current[i] = el }} className="journey-anchor" aria-hidden="true" />
            <p className="mono journey-when">
              {c.when}<span className={`journey-kind journey-kind-${c.kind}`}>{KIND_LABEL[c.kind]}</span>
            </p>
            <h3 className="journey-title">{c.title}</h3>
            {c.place && <p className="mono journey-place">{c.place}</p>}
            <p className="journey-story">{c.story}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
