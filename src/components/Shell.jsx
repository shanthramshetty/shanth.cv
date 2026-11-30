import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useTheme } from '../useTheme.js'
import profileImg from '../assets/images/profile.webp'
import { EMAIL } from '../data/site'

/*
 * Site shell: a fixed left panel (location, live dial, controls) and a
 * mono top navigation that sits over the right panel.
 */

const TZ = 'Asia/Kolkata'

/* ── Live dial ────────────────────────────────────────────────────── */

function useNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return now
}

function timeParts(date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  }).formatToParts(date)
  const get = t => parts.find(p => p.type === t)?.value ?? '00'
  return { h: get('hour'), m: get('minute'), s: Number(get('second')) }
}

/* String dial: each elapsed second gets a label on the ring and a curved
   string into the time. The newest second is drawn in the signal colour,
   strings lean toward the pointer, and the fan resets every minute. */
function Dial() {
  const now = useNow()
  const reduce = useReducedMotion()
  const { h, m, s } = timeParts(now)
  const [pointer, setPointer] = useState(null)
  const frame = useRef(0)
  const C = 200, R = 168

  const onMove = e => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 400
    const y = ((e.clientY - rect.top) / rect.height) * 400
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => setPointer({ x, y }))
  }

  return (
    <div
      className="dial" role="timer" aria-label={`Local time in Bengaluru ${h}:${m}`}
      onPointerMove={reduce ? undefined : onMove}
      onPointerLeave={() => setPointer(null)}
    >
      <svg viewBox="0 0 400 400" aria-hidden="true">
        {Array.from({ length: s + 1 }, (_, i) => {
          const a = (i * 6) * Math.PI / 180            // 00 at 3 o'clock, counter-clockwise
          const px = C + Math.cos(a) * (R - 14), py = C - Math.sin(a) * (R - 14)
          const lx = C + Math.cos(a) * R, ly = C - Math.sin(a) * R
          // control point: halfway, pushed sideways, pulled toward the pointer
          let qx = (px + C) / 2 + Math.sin(a) * 38, qy = (py + C) / 2 + Math.cos(a) * 38
          if (pointer) { qx += (pointer.x - qx) * 0.35; qy += (pointer.y - qy) * 0.35 }
          const latest = i === s
          return (
            <g key={i}>
              <motion.path
                d={`M ${px} ${py} Q ${qx} ${qy} ${C} ${C}`}
                className={latest ? 'dial-string dial-string-now' : 'dial-string'}
                initial={reduce || !latest ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
              <text x={lx} y={ly} className={latest ? 'dial-label dial-label-now' : 'dial-label'} textAnchor="middle" dominantBaseline="central">
                {String(i).padStart(2, '0')}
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
      <p className="mono dial-zone">IST · GMT+5:30</p>
    </div>
  )
}

/* ── About art: photo inside slowly rotating circular text ────────── */

function OrbitPortrait() {
  const text = 'creative design is an art · ux designer · bengaluru · '
  return (
    <div className="orbit" aria-hidden="true">
      <svg viewBox="0 0 400 400" className="orbit-ring">
        <defs>
          <path id="orbit-path" d="M200,200 m-160,0 a160,160 0 1,1 320,0 a160,160 0 1,1 -320,0" />
        </defs>
        <text className="orbit-text">
          <textPath href="#orbit-path" textLength="1000">{text.repeat(2)}</textPath>
        </text>
      </svg>
      <img src={profileImg} alt="" className="orbit-photo" />
    </div>
  )
}

/* ── Case study art: big index + title ────────────────────────────── */

function ProjectMark({ project, total }) {
  return (
    <div className="pmark">
      <p className="mono">Case study</p>
      <p className="pmark-num">
        {project.number}<span>/{String(total).padStart(2, '0')}</span>
      </p>
      <p className="pmark-title">{project.title}</p>
      <p className="mono pmark-cat">{project.category} · {project.year}</p>
    </div>
  )
}

export function LeftPanel({ page, project, total }) {
  const { theme, toggleTheme } = useTheme()
  const view = project ? `p-${project.id}` : page

  return (
    <aside className={`panel panel-left panel-left-${project ? 'project' : page}`} aria-label="Site info">
      <p className="mono panel-left-top">Bengaluru, India</p>

      <div className="panel-left-art">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="panel-left-art-inner"
          >
            {project ? <ProjectMark project={project} total={total} />
              : page === 'about' ? <OrbitPortrait />
              : <Dial />}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="panel-left-foot mono">
        <button onClick={toggleTheme} className="invert-btn" aria-pressed={theme === 'dark'}>
          <span className="invert-swatch" aria-hidden="true" />
          Invert color
        </button>
        <span className="status"><span className="status-dot" aria-hidden="true" />Open to work</span>
      </div>
    </aside>
  )
}

/* ── Top navigation ───────────────────────────────────────────────── */

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
]

export function TopNav({ page, onNavigate }) {
  return (
    <header className="topnav mono">
      <nav aria-label="Main">
        <button className="topnav-home" onClick={() => onNavigate('work')} aria-label="Shanthram Shetty, home">SS</button>
        {LINKS.map(l => (
          <button
            key={l.id}
            onClick={() => onNavigate(l.id)}
            aria-current={page === l.id ? 'page' : undefined}
            className={page === l.id ? 'is-active' : undefined}
          >
            {l.label}
          </button>
        ))}
      </nav>
      <a href={`mailto:${EMAIL}`} className="topnav-mail">
        <span className="topnav-mail-full">{EMAIL}</span>
        <span className="topnav-mail-short">Email</span> ↗
      </a>
    </header>
  )
}
