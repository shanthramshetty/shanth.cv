import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useScroll, useMotionValueEvent } from 'framer-motion'
import { BOOK } from '../../features/about/about.content'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { pad2 } from '../../utils/format'

const PAGE_MS = 6500 // time on each page before it turns
const N = BOOK.length

const STAGGER_S = 0.16 // delay between pages when several turn at once

/**
 * Where page `i` sits when page `current` is open. Every state uses the same
 * transform shape (translateX, translateZ, rotateY) so the browser blends the
 * angles smoothly. Pages hinge on the spine at the left: turning forward, a
 * page lifts toward the reader, sweeps over the spine (-180°) and tucks into
 * the fan of read pages behind it (-258° ≈ 102°); turning back reverses that
 * path. Unread pages wait just behind the open one with their edges showing.
 */
function pageTransform(i, current) {
  const k = current - i
  if (k > 0) return { x: 0, z: 0, a: -(258 - Math.min(k, 6) * 2.4), shade: 0.22 } // read
  if (k === 0) return { x: 0, z: 0, a: -3, shade: 0 } // open
  const d = Math.min(-k, 4) // unread
  return { x: d * 3, z: -d * 6, a: -3 + d * 1.1, shade: Math.min(0.07 * d, 0.2) }
}

/** Pages between `from` and `to` turn one after another, nearest first. */
function turnDelay(i, from, to) {
  if (to > from && i >= from && i < to) return (i - from) * STAGGER_S
  if (to < from && i >= to && i < from) return (from - 1 - i) * STAGGER_S
  return 0
}

/** One scrapbook page of the journey. */
function Page({ page, i, current, from, onTurn }) {
  const open = i === current
  const t = pageTransform(i, current)
  return (
    <article
      className={`jb-page${open ? ' is-open' : ''}${i < current ? ' is-read' : ''}`}
      style={{
        transform: `translateX(${t.x}px) translateZ(${t.z}px) rotateY(${t.a}deg)`,
        transitionDelay: `${turnDelay(i, from, current)}s`,
        zIndex: open ? 60 : i < current ? 50 - (current - i) : 40 - (i - current),
        '--shade': t.shade,
      }}
      aria-hidden={!open}
      onClick={e => {
        if (!open) return onTurn(i)
        const r = e.currentTarget.getBoundingClientRect()
        onTurn(e.clientX - r.left > r.width * 0.4 ? i + 1 : i - 1)
      }}
    >
      <div className="jb-paper">
        <header className="jb-top">
          <span className="jb-no">{pad2(i)}</span>
          <span className="mono jb-tag">{page.tag}</span>
        </header>
        <figure className="jb-photo">
          <img src={page.image} alt="" loading={i < 2 ? 'eager' : 'lazy'} />
          <span className="jb-tape jb-tape-a" aria-hidden="true" />
          <span className="jb-tape jb-tape-b" aria-hidden="true" />
        </figure>
        <h3 className="jb-title">{page.title}</h3>
        <p className="jb-line">{page.line}</p>
        <footer className="mono jb-foot">
          <span>The Climb</span>
          <span>p. {pad2(i + 1)} / {pad2(N)}</span>
        </footer>
      </div>
      <div className="jb-back" aria-hidden="true"><span className="mono">The Climb</span></div>
    </article>
  )
}

/**
 * About page art: the journey as a journal (inspired by a Pinterest digital
 * book). Each chapter is a scrapbook page; pages turn one by one around the
 * spine with a smooth 3D flip and fan out like a real book. It turns on a
 * timer (paused on hover); click the right/left of the page, the arrows or
 * the dots to turn; on desktop, scrolling the page also turns to the
 * matching chapter. Reduced motion: no autoplay and instant turns.
 */
export default function JourneyBook() {
  const reduce = useReducedMotion()
  const pinned = useMediaQuery('(min-width: 1024px)')
  // `from` is the page we came from, so multi-page jumps can turn in sequence.
  const [{ current, from }, setNav] = useState({ current: 0, from: 0 })
  const [hover, setHover] = useState(false)
  const setCurrent = next => setNav(n => {
    const c = typeof next === 'function' ? next(n.current) : next
    return c === n.current ? n : { current: c, from: n.current }
  })
  const turn = i => setCurrent(Math.max(0, Math.min(N - 1, i)))

  useEffect(() => {
    if (reduce || hover) return
    const id = setTimeout(() => setCurrent(c => (c + 1) % N), current === N - 1 ? PAGE_MS + 1500 : PAGE_MS)
    return () => clearTimeout(id)
  }, [current, hover, reduce])

  const { scrollYProgress } = useScroll()
  const lastScroll = useRef(0)
  useMotionValueEvent(scrollYProgress, 'change', v => {
    if (!pinned) return
    const i = Math.min(N - 1, Math.floor(v * N * 0.999))
    if (i !== lastScroll.current) { lastScroll.current = i; setCurrent(i) }
  })

  return (
    <section
      className={`jb${reduce ? ' is-still' : ''}`} aria-roledescription="carousel" aria-label="My journey, as a book"
      onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}
    >
      <header className="jb-head" aria-hidden="true">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={current} className="jb-head-roll"
            initial={reduce ? false : { y: 26, opacity: 0, filter: 'blur(4px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={reduce ? { opacity: 0 } : { y: -26, opacity: 0, filter: 'blur(4px)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: reduce ? 0 : 0.15 }}
          >
            <p className="jb-year">{BOOK[current].title} <span>✦</span></p>
            <p className="mono jb-count">
              {current === 0 ? 'Opening' : `Chapter ${current}`} · {BOOK[current].tag} · p. {pad2(current + 1)}/{pad2(N)}
            </p>
          </motion.div>
        </AnimatePresence>
      </header>

      <div className="jb-stage">
        <div className="jb-book">
          {BOOK.map((p, i) => <Page key={p.title} page={p} i={i} current={current} from={from} onTurn={turn} />)}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">Page {current + 1} of {N}: {BOOK[current].title}. {BOOK[current].line}</p>

      <nav className="jb-nav" aria-label="Turn pages">
        <button className="jb-btn" onClick={() => turn(current - 1)} disabled={current === 0} aria-label="Previous page">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <div className="jb-dots">
          {BOOK.map((p, i) => (
            <button key={p.title} className={i === current ? 'is-on' : undefined} onClick={() => turn(i)} aria-label={`Page ${i + 1}: ${p.title}`} aria-current={i === current ? 'page' : undefined} />
          ))}
        </div>
        <button className="jb-btn" onClick={() => turn(current + 1)} disabled={current === N - 1} aria-label="Next page">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </nav>
    </section>
  )
}
