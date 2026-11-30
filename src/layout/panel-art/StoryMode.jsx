import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import avatar from '../../assets/images/profile-hero.webp'
import { JOURNEY } from '../../features/about/about.content'
import { pad2 } from '../../utils/format'

const ADVANCE_MS = 5200
const STAMP = { start: 'Start', up: 'High', down: 'Low', turn: 'Turning point', now: 'Now playing' }
/* Comic-poster skies, one per chapter (cycled if there are more chapters). */
const SKIES = [
  ['#ffb347', '#ff5f6d', '#5b2a86'],
  ['#ffd86f', '#fc6262', '#2b1055'],
  ['#7ee8fa', '#80ff72', '#1f4037'],
  ['#ff9a8b', '#ff6a88', '#4a1e6b'],
  ['#f6d365', '#fda085', '#2c3e50'],
  ['#fbc2eb', '#a18cd1', '#1b1b3a'],
]

/** Tiny ups-and-downs graph of the whole journey with the current chapter marked. */
function Sparkline({ index }) {
  const levels = JOURNEY.map(c => c.level)
  const min = Math.min(...levels), max = Math.max(...levels)
  const W = 160, H = 34
  const pts = levels.map((l, i) => [ (i / (levels.length - 1)) * W, H - 4 - ((l - min) / (max - min || 1)) * (H - 8) ])
  return (
    <svg className="story-spark" viewBox={`-4 -4 ${W + 8} ${H + 8}`} aria-hidden="true">
      <polyline points={pts.map(p => p.join(',')).join(' ')} />
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === index ? 4.5 : 2.5} className={i === index ? 'is-on' : undefined} />)}
    </svg>
  )
}

/**
 * About page art: the journey as a comic-poster "story mode". Chapters cycle
 * like loading screens (pausing on hover/focus); readers can step through
 * them manually. Static, manual-only when reduced motion is on.
 */
export default function StoryMode() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const chapter = JOURNEY[index]
  const [top, mid, deep] = SKIES[index % SKIES.length]
  const go = step => setIndex(i => (i + step + JOURNEY.length) % JOURNEY.length)

  useEffect(() => {
    if (reduce || paused) return
    const id = setTimeout(() => go(1), ADVANCE_MS)
    return () => clearTimeout(id)
  }, [index, paused, reduce])

  return (
    <section
      className="story" aria-roledescription="carousel" aria-label="My journey"
      onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}
    >
      <div className="story-poster" style={{ '--sky-top': top, '--sky-mid': mid, '--sky-deep': deep }}>
        <div className="story-sky" aria-hidden="true" />
        <div className="story-halftone" aria-hidden="true" />
        <div className="story-sun" aria-hidden="true" />

        <motion.img
          src={avatar} alt="" className="story-hero"
          key={`hero-${index}`}
          initial={reduce ? false : { scale: 1.12, rotate: 0, x: 24 }}
          animate={{ scale: 1, rotate: 3, x: 0 }}
          transition={{ duration: ADVANCE_MS / 1000, ease: 'linear' }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={index} className="story-copy" aria-live="polite"
            initial={reduce ? false : { opacity: 0, x: -30, skewX: -6 }}
            animate={{ opacity: 1, x: 0, skewX: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: 30, skewX: 6 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="story-chapter">Chapter {pad2(index + 1)} <span>/ {pad2(JOURNEY.length)}</span></p>
            <h2 className="story-title">{chapter.title}</h2>
            <p className="story-caption">{chapter.caption || chapter.story}</p>
            <p className="story-when">{chapter.when}</p>
            <span className={`story-stamp story-stamp-${chapter.kind}`}>{STAMP[chapter.kind]}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="story-hud">
        <button className="story-btn" onClick={() => go(-1)} aria-label="Previous chapter">◀</button>
        <div className="story-meter">
          <Sparkline index={index} />
          <div className="story-bars" aria-hidden="true">
            {JOURNEY.map((c, i) => (
              <span key={c.title} className={i < index ? 'is-done' : i === index ? 'is-now' : undefined}>
                {i === index && !reduce && !paused && <i key={index} style={{ animationDuration: `${ADVANCE_MS}ms` }} />}
              </span>
            ))}
          </div>
        </div>
        <button className="story-btn" onClick={() => go(1)} aria-label="Next chapter">▶</button>
      </div>
    </section>
  )
}
