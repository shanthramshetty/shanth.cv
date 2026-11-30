import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useMotionValue, useSpring, useMotionValueEvent, animate } from 'framer-motion'
import { PROJECTS } from '../../content/projects'
import { pad2 } from '../../utils/format'
import ProjectSlide from './ProjectSlide'

const N = PROJECTS.length
const ITEM_PX = 520 // wheel distance that moves one project
const MAX_EVENT_PX = 90 // cap per wheel event so fast flicks stay controllable
const QUIET_MS = 160 // wheel pause that counts as "stopped" → glide to a project
const NUDGE = 0.12 // a small push past a project is enough to go to the next one
const OPEN_AT = 0.8 // text shows once the card is 80% open

const wrap = v => ((Math.round(v) % N) + N) % N

/**
 * Work, quynh.moe style, driven continuously. The wheel moves a target
 * position; a spring follows it, so cards glide with the scroll instead of
 * stepping. While moving, the current project is a centred card with peeks
 * of the previous/next above and below. When the wheel stops it glides to the
 * nearest project (or the next one, if nudged past) and opens to the full
 * panel; the text then fades in 0 → 100%. Keys, buttons and swipes move one
 * project. Loops forever.
 */
export default function WorkCarousel({ index, setIndex, onOpen }) {
  const reduce = useReducedMotion()
  const stageRef = useRef(null)
  const target = useMotionValue(index)
  const pos = useSpring(target, reduce ? { stiffness: 2000, damping: 120 } : { stiffness: 140, damping: 26, mass: 0.9, restDelta: 0.0005 })
  const open = useMotionValue(1)
  const [current, setCurrent] = useState(index)
  const [textOn, setTextOn] = useState(true)
  const wheel = useRef({ last: 0, start: 0, timer: 0 })
  const openAnim = useRef(null)
  const openTo = useRef(1)

  const setOpen = useCallback(to => {
    if (openTo.current === to) return
    openTo.current = to
    openAnim.current?.stop()
    openAnim.current = animate(open, to, reduce ? { duration: 0 } : to === 1
      ? { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
      : { duration: 0.45, ease: [0.4, 0, 0.2, 1] })
  }, [open, reduce])

  // Track the project nearest the centre, and open up once the spring rests on it.
  useMotionValueEvent(pos, 'change', p => {
    const near = wrap(p)
    if (near !== current) setCurrent(near)
  })
  useMotionValueEvent(pos, 'animationComplete', () => {
    if (Math.abs(target.get() - Math.round(target.get())) < 1e-6 && performance.now() - wheel.current.last > QUIET_MS) {
      setIndex(wrap(target.get()))
      setOpen(1)
    }
  })
  useMotionValueEvent(open, 'change', o => {
    const on = o >= OPEN_AT
    if (on !== textOn) setTextOn(on)
  })

  const goTo = useCallback(t => {
    setOpen(0)
    target.set(t)
  }, [setOpen, target])

  const step = useCallback(dir => goTo(Math.round(target.get()) + dir), [goTo, target])

  // Wheel: follows the scroll continuously, then glides to a project.
  useEffect(() => {
    const el = stageRef.current
    const w = wheel.current
    if (!el) return
    const settle = () => {
      const t = target.get(), base = w.start
      const moved = t - base
      const dest = Math.abs(moved) < NUDGE ? Math.round(base) : moved > 0 ? Math.ceil(t - NUDGE + 1e-6) : Math.floor(t + NUDGE - 1e-6)
      target.set(dest)
    }
    const onWheel = e => {
      e.preventDefault()
      const now = performance.now()
      if (now - w.last > QUIET_MS) w.start = Math.round(target.get())
      w.last = now
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientHeight : 1
      const raw = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * unit
      const delta = Math.max(-MAX_EVENT_PX, Math.min(MAX_EVENT_PX, raw))
      setOpen(0)
      target.set(target.get() + delta / ITEM_PX)
      clearTimeout(w.timer)
      w.timer = setTimeout(settle, QUIET_MS)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => { el.removeEventListener('wheel', onWheel); clearTimeout(w.timer) }
  }, [setOpen, target])

  // Touch: horizontal swipes (vertical drags still scroll the page on phones).
  const touch = useRef(null)
  const onTouchStart = e => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY } }
  const onTouchEnd = e => {
    if (!touch.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touch.current.x, dy = t.clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
  }

  // Keyboard: arrows / page keys move one project.
  useEffect(() => {
    const onKey = e => {
      if (e.target.closest?.('input, textarea, select, [contenteditable]')) return
      if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); step(1) }
      if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); step(-1) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step])

  const project = PROJECTS[current]

  return (
    <section
      ref={stageRef} className={`work-stage${textOn ? '' : ' is-card'}`}
      aria-roledescription="carousel" aria-label="Selected work"
      onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
    >
      <h1 className="sr-only">Selected work</h1>
      {PROJECTS.map((p, i) => (
        <ProjectSlide
          key={p.id} project={p} i={i} n={N} pos={pos} open={open} current={i === current}
          onSelect={() => {
            if (i === current) { if (textOn) onOpen(p.id); return }
            const d = (((i - current) % N) + N) % N
            step(d > N / 2 ? d - N : d)
          }}
        />
      ))}

      <AnimatePresence>
        {textOn && (
          <motion.div
            key={project.id} className="wcopy"
            initial={reduce ? false : 'off'} animate="on" exit="off"
            variants={{ on: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } }, off: { transition: { staggerChildren: 0 } } }}
          >
            <motion.span className="slide-edge slide-edge-l mono" variants={FADE}>{project.number} / {pad2(N)}</motion.span>
            <motion.span className="slide-edge slide-edge-r mono" variants={FADE}>{project.year}</motion.span>
            {project.status && (
              <motion.span className="status-pill mono slide-status" variants={FADE}>
                <span className="status-pill-dot" aria-hidden="true" />{project.status}
              </motion.span>
            )}
            <div className="slide-copy">
              <motion.h2 className="slide-title" variants={FADE}>{project.title}</motion.h2>
              <motion.div className="slide-aside" variants={FADE}>
                <p className="mono slide-cat">{project.category}</p>
                {project.showcase?.statement && <p className="slide-statement">{project.showcase.statement}</p>}
                <button className="slide-cta mono" onClick={() => onOpen(project.id)}>
                  <span className="slide-cta-sq" aria-hidden="true" />
                  See details
                  <span className="sr-only"> of {project.title}, project {current + 1} of {N}</span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="work-nav">
        <button className="work-nav-btn" onClick={() => step(-1)} aria-label="Previous project">↑</button>
        <span className="mono work-nav-count" aria-live="polite">{pad2(current + 1)} / {pad2(N)}</span>
        <button className="work-nav-btn" onClick={() => step(1)} aria-label="Next project">↓</button>
      </div>
    </section>
  )
}

const FADE = {
  off: { opacity: 0, y: 16, transition: { duration: 0.3, ease: [0.4, 0, 1, 1] } },
  on: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}
