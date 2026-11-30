import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useScroll, useMotionValueEvent } from 'framer-motion'
import { JOURNEY, JOURNEY_INTRO } from '../../features/about/about.content'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { pad2 } from '../../utils/format'

const FRAMES = [JOURNEY_INTRO, ...JOURNEY]
const ADVANCE_MS = 5200
const KIND = { start: 'Start', up: 'High', down: 'Low', turn: 'Turning point', now: 'Now playing' }
const COLS = 9
const ROWS = 12

/* Deterministic pseudo-random in [0, 1) so renders stay pure. */
const rand = seed => {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

/** Blocky pixel dissolve that plays whenever the scene changes. */
function PixelWipe({ seed }) {
  const cells = useMemo(
    () => Array.from({ length: COLS * ROWS }, (_, i) => rand(seed * 1000 + i)),
    [seed],
  )
  return (
    <div className="story-pixels" aria-hidden="true">
      {cells.map((r, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 0.55, delay: r * 0.35, times: [0, 0.3, 0.55, 1], ease: 'linear' }}
        />
      ))}
    </div>
  )
}

/** Tiny ups-and-downs graph of the journey with the current chapter marked. */
function Sparkline({ index }) {
  const levels = JOURNEY.map(c => c.level)
  const min = Math.min(...levels), max = Math.max(...levels)
  const W = 160, H = 30
  const pts = levels.map((l, i) => [(i / (levels.length - 1)) * W, H - 4 - ((l - min) / (max - min || 1)) * (H - 8)])
  return (
    <svg className="story-spark" viewBox={`-4 -4 ${W + 8} ${H + 8}`} aria-hidden="true">
      <polyline points={pts.map(p => p.join(',')).join(' ')} />
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === index - 1 ? 4.5 : 2.5} className={i === index - 1 ? 'is-on' : undefined} />)}
    </svg>
  )
}

/**
 * About page art: the journey as anime scenes.
 * Desktop (sticky panel): the scene follows the reader's scroll through the page.
 * Mobile: the panel isn't pinned, so scenes autoplay with prev/next controls.
 */
export default function StoryMode() {
  const reduce = useReducedMotion()
  const scrollDriven = useMediaQuery('(min-width: 1024px)')
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const frame = FRAMES[index]
  const { scrollYProgress } = useScroll()

  useMotionValueEvent(scrollYProgress, 'change', v => {
    if (!scrollDriven) return
    const next = Math.min(FRAMES.length - 1, Math.floor(v * FRAMES.length * 0.999))
    setIndex(i => (i === next ? i : next))
  })

  useEffect(() => {
    if (scrollDriven || reduce || paused) return
    const id = setTimeout(() => setIndex(i => (i + 1) % FRAMES.length), ADVANCE_MS)
    return () => clearTimeout(id)
  }, [index, paused, reduce, scrollDriven])

  const go = step => setIndex(i => (i + step + FRAMES.length) % FRAMES.length)

  return (
    <section
      className="story" aria-roledescription="carousel" aria-label="My journey"
      onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}
    >
      <div className="story-frame">
        <AnimatePresence initial={false}>
          <motion.img
            key={frame.image}
            src={frame.image} alt="" className="story-scene"
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 0.01, delay: reduce ? 0 : 0.22 }, scale: { duration: reduce ? 0 : 7, ease: 'linear' } }}
          />
        </AnimatePresence>
        {!reduce && <PixelWipe key={index} seed={index + 1} />}
        <div className="story-shade" aria-hidden="true" />

        <div className="story-corner mono" aria-hidden="true">
          <span>{index === 0 ? 'Intro' : `Ch. ${pad2(index)}`}</span>
          <span>/ {pad2(JOURNEY.length)}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={index} className="story-copy" aria-live="polite"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.5, delay: reduce ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mono story-when">
              <span className="story-dot" aria-hidden="true" />{frame.when}
              <span className={`story-kind story-kind-${frame.kind}`}>{KIND[frame.kind]}</span>
            </p>
            <h2 className="story-title">{frame.title}</h2>
            <p className="story-caption">{frame.caption}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="story-hud">
        {!scrollDriven && <button className="story-btn" onClick={() => go(-1)} aria-label="Previous chapter">◀</button>}
        <div className="story-meter">
          <Sparkline index={index} />
          <div className="story-bars" aria-hidden="true">
            {FRAMES.map((f, i) => (
              <span key={f.title} className={i < index ? 'is-done' : i === index ? 'is-now' : undefined}>
                {!scrollDriven && i === index && !reduce && !paused && <i key={index} style={{ animationDuration: `${ADVANCE_MS}ms` }} />}
              </span>
            ))}
          </div>
          {scrollDriven && <p className="mono story-hint">Scroll to continue the story ↓</p>}
        </div>
        {!scrollDriven && <button className="story-btn" onClick={() => go(1)} aria-label="Next chapter">▶</button>}
      </div>
    </section>
  )
}
