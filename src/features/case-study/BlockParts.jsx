import { useRef, useState } from 'react'
import { pad2 } from '../../utils/format'

/** Small presentational pieces shared by the case-study blocks. */

export function Heading({ children }) {
  return children ? <h2 className="cs2-h">{children}</h2> : null
}

export function Prose({ body, lead = true }) {
  const list = Array.isArray(body) ? body : body ? [body] : []
  return list.map((p, i) => (
    <p key={i} className={i === 0 && lead ? 'cs2-lead' : 'cs2-p'}>{p}</p>
  ))
}

export function Figure({ img, index, onOpen, className = '' }) {
  return (
    <figure className={`cs2-fig ${className}`}>
      <button className="cs2-fig-media" onClick={() => onOpen(img)} aria-label={`Enlarge: ${img.alt}`}>
        <img
          src={img.src} alt={img.alt} loading="lazy" decoding="async"
          width={img.width || 1600} height={img.height || 900}
        />
      </button>
      {(img.caption || index) && (
        <figcaption>
          <span className="cs2-mono">Fig. {pad2(index)}</span>
          {img.caption && <span>{img.caption}</span>}
        </figcaption>
      )}
    </figure>
  )
}

export function Phone({ img, onOpen }) {
  return (
    <button className="cs2-phone" onClick={() => onOpen(img)} aria-label={`Enlarge screen: ${img.alt}`}>
      <img src={img.src} alt={img.alt} loading="lazy" decoding="async" width="402" height="874" />
    </button>
  )
}

/* Each block returns { body, wide } — `wide` spans the full section width */


/** A swipeable slide deck: one slide in view, scroll-snap track, prev/next and a counter. */
export function Deck({ slides, onOpen, label }) {
  const track = useRef(null)
  const [at, setAt] = useState(0)

  const onScroll = () => {
    const el = track.current
    if (el) setAt(Math.round(el.scrollLeft / el.clientWidth))
  }
  const go = i => {
    const el = track.current
    if (!el) return
    const n = Math.max(0, Math.min(slides.length - 1, i))
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: n * el.clientWidth, behavior: smooth ? 'smooth' : 'auto' })
  }
  const onKey = e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1) }
  }

  return (
    <div className="cs2-deck" role="region" aria-roledescription="carousel" aria-label={label}>
      <ol className="cs2-deck-track" ref={track} onScroll={onScroll} onKeyDown={onKey} tabIndex={0}>
        {slides.map((img, i) => (
          <li key={img.src} aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
            <button className="cs2-fig-media" onClick={() => onOpen(img)} aria-label={`Enlarge: ${img.alt}`}>
              <img src={img.src} alt={img.alt} loading="lazy" decoding="async" width="1920" height="1484" />
            </button>
          </li>
        ))}
      </ol>
      <div className="cs2-deck-bar">
        <span className="cs2-mono cs2-deck-cap" aria-live="polite">
          <span className="cs2-idx">{pad2(at + 1)} / {pad2(slides.length)}</span>
          {slides[at]?.caption && <span>{slides[at].caption}</span>}
        </span>
        <span className="cs2-deck-nav">
          <button onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous slide">←</button>
          <button onClick={() => go(at + 1)} disabled={at === slides.length - 1} aria-label="Next slide">→</button>
        </span>
      </div>
    </div>
  )
}
