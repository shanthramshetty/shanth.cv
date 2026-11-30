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

