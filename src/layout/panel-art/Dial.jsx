import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useNow } from '../../hooks/useNow'
import { useAnimationTime } from '../../hooks/useAnimationTime'
import { timeParts, pad2 } from '../../utils/format'
import { SITE } from '../../config/site'
import { EASE_OUT } from '../../config/motion'

const C = 200 // centre of the 400×400 viewBox
const R = 168 // label ring radius

/**
 * String clock, running clockwise from 12: each elapsed second gets a label
 * on the ring and a curved string into the time. Strings sway like a slow
 * wave, lean toward the pointer, and the fan resets every minute.
 */
export default function Dial() {
  const now = useNow()
  const reduce = useReducedMotion()
  const { h, m, s } = timeParts(now, SITE.timeZone)
  const [pointer, setPointer] = useState(null)
  const t = useAnimationTime(!reduce)
  const frame = useRef(0)

  const onMove = e => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 400
    const y = ((e.clientY - rect.top) / rect.height) * 400
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => setPointer({ x, y }))
  }

  return (
    <div
      className="dial" role="timer" aria-label={`Local time in ${SITE.location} ${h}:${m}`}
      onPointerMove={reduce ? undefined : onMove}
      onPointerLeave={() => setPointer(null)}
    >
      <svg viewBox="0 0 400 400" aria-hidden="true">
        {Array.from({ length: s + 1 }, (_, i) => {
          const a = (i * 6 * Math.PI) / 180 // 00 at 12 o'clock, running clockwise like a real clock
          const dx = Math.sin(a), dy = -Math.cos(a) // unit vector toward the label
          const px = C + dx * (R - 14), py = C + dy * (R - 14)
          const lx = C + dx * R, ly = C + dy * R
          // control point: halfway, nudged sideways (clockwise) so strings curve
          // gentle wave: the sideways bend sways over time, phase-shifted per string
          const bend = 38 + Math.sin(t * 1.6 - i * 0.35) * 9
          let qx = (px + C) / 2 - dy * bend, qy = (py + C) / 2 + dx * bend
          if (pointer) { qx += (pointer.x - qx) * 0.35; qy += (pointer.y - qy) * 0.35 }
          const latest = i === s
          return (
            <g key={i}>
              <motion.path
                d={`M ${px} ${py} Q ${qx} ${qy} ${C} ${C}`}
                className={latest ? 'dial-string dial-string-now' : 'dial-string'}
                initial={reduce || !latest ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, ease: EASE_OUT }}
              />
              <text x={lx} y={ly} className={latest ? 'dial-label dial-label-now' : 'dial-label'} textAnchor="middle" dominantBaseline="central">
                {pad2(i)}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="dial-time">
        <span>{h}</span>
        <span className={reduce ? 'dial-colon' : 'dial-colon dial-colon-blink'}>:</span>
        <span>{m}</span>
      </div>
      <p className="mono dial-zone">{SITE.timeZoneLabel}</p>
    </div>
  )
}
