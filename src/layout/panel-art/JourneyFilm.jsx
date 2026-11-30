import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useScroll, useMotionValueEvent } from 'framer-motion'
import { FILM } from '../../features/about/about.content'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { pad2 } from '../../utils/format'

const SCENE_MS = 7500 // how long each scene plays

/** Narration revealed word by word, like a trailer title card. */
function Narration({ text, reduce }) {
  const words = text.split(' ')
  return (
    <p className="film-line">
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={reduce ? false : { opacity: 0, filter: 'blur(6px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, delay: reduce ? 0 : 0.9 + i * 0.07, ease: 'easeOut' }}
        >
          {w}{' '}
        </motion.span>
      ))}
    </p>
  )
}

/**
 * About page art: the journey as a vintage 1998 movie trailer. One scene per
 * chapter (street → classrooms → cricket → code → 7EDGE → the next hill),
 * each with a slow push-in, letterbox bars, film grain, light leaks and dust,
 * and the narration as a title card. Plays on a timer (pauses on hover);
 * on desktop, where this panel is pinned, scrolling the page also cuts to
 * the matching scene. Reduced motion: no autoplay, push-in or grain motion.
 */
export default function JourneyFilm() {
  const reduce = useReducedMotion()
  const pinned = useMediaQuery('(min-width: 1024px)')
  const [scene, setScene] = useState(0)
  const [playing, setPlaying] = useState(!reduce)
  const [hover, setHover] = useState(false)
  const s = FILM[scene]
  const running = playing && !hover && !reduce

  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => setScene(i => (i + 1) % FILM.length), SCENE_MS)
    return () => clearTimeout(id)
  }, [scene, running])

  const { scrollYProgress } = useScroll()
  const lastScroll = useRef(0)
  useMotionValueEvent(scrollYProgress, 'change', v => {
    if (!pinned) return
    const i = Math.min(FILM.length - 1, Math.floor(v * FILM.length * 0.999))
    if (i !== lastScroll.current) { lastScroll.current = i; setScene(i) }
  })

  const go = step => setScene(i => (i + step + FILM.length) % FILM.length)

  return (
    <section
      className={`film${running ? ' is-running' : ''}`} aria-roledescription="carousel" aria-label="My journey, as a film"
      onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}
    >
      <div className="film-frame">
        <AnimatePresence initial={false}>
          <motion.img
            key={s.image} src={s.image} alt="" className="film-scene"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: reduce ? 1.04 : 1.16 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: reduce ? 0 : 1.1, ease: 'easeInOut' },
              scale: { duration: reduce ? 0 : SCENE_MS / 1000 + 1.2, ease: 'linear' },
            }}
          />
        </AnimatePresence>
        {!reduce && <motion.div key={`flash-${scene}`} className="film-flash" initial={{ opacity: 0.55 }} animate={{ opacity: 0 }} transition={{ duration: 0.9 }} aria-hidden="true" />}
        <div className="film-leak" aria-hidden="true" />
        <div className="film-vignette" aria-hidden="true" />
        <div className="film-grain" aria-hidden="true" />
        <div className="film-scratch" aria-hidden="true" />

        <div className="film-bar film-bar-top mono" aria-hidden="true">
          <span>The long climb · 1998 – now</span>
          <span>Reel {pad2(scene + 1)} / {pad2(FILM.length)}</span>
        </div>

        <div className="film-copy" aria-live="polite">
          {/* Re-keyed per scene with no exit step, so fast scrolling never leaves a stale card. */}
          <div key={scene}>
              <motion.p
                className="film-kicker"
                initial={reduce ? false : { opacity: 0, letterSpacing: '0.6em' }}
                animate={{ opacity: 1, letterSpacing: '0.32em' }}
                transition={{ duration: 1.4, delay: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {s.kicker}
              </motion.p>
              <Narration text={s.line} reduce={reduce} />
          </div>
        </div>

        <div className="film-bar film-bar-bottom">
          <button className="film-btn" onClick={() => go(-1)} aria-label="Previous scene">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
          </button>
          <div className="film-ticks" aria-hidden="true">
            {FILM.map((f, i) => (
              <span key={f.kicker} className={i < scene ? 'is-done' : i === scene ? 'is-now' : undefined}>
                {i === scene && running && <i key={scene} style={{ animationDuration: `${SCENE_MS}ms` }} />}
              </span>
            ))}
          </div>
          <button className="film-btn" onClick={() => setPlaying(p => !p)} aria-label={playing ? 'Pause' : 'Play'} aria-pressed={playing}>
            {playing
              ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
              : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>}
          </button>
          <button className="film-btn" onClick={() => go(1)} aria-label="Next scene">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5v14l11-7z" /></svg>
          </button>
        </div>
      </div>
    </section>
  )
}
