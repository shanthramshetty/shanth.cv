import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useTheme } from '../useTheme.js'
import { readableAccent } from '../utils/color.js'

/*
 * Bento-style project block for the Work listing:
 *   statement headline + tags
 *   [ visual card (gradient + inset media + caption) | summary card (+ CTA) ]
 *   [ highlight ][ highlight ][ highlight ][ highlight ]
 * Content comes from `project.showcase`; media from `project.mockup`.
 */

const SERIF = "'DM Serif Display', serif"
const SANS = "'Inter', sans-serif"
const EASE = [0.22, 1, 0.36, 1]

/* ── Small line-icon set (24px grid, 1.75 stroke) ─────────────────── */
const ICON_PATHS = {
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M6.3 17.7l2.8-2.8M14.9 9.1l2.8-2.8',
  images: 'M3 5h14v12H3zM7 21h14V9M3 14l4-4 4 4 2-2 4 4',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6',
  type: 'M4 7V5h16v2M9 19h6M12 5v14',
  pin: 'M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  camera: 'M3 8h4l2-3h6l2 3h4v12H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  sliders: 'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4',
  check: 'M4 12l5 5L20 6',
}

function Icon({ name, color }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICON_PATHS[name] || ICON_PATHS.spark} />
    </svg>
  )
}

/* ── Video that only plays while visible (saves data + battery) ───── */
export function InViewVideo({ src, style }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduce) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {})
      else el.pause()
    }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [reduce])

  return <video ref={ref} src={src} muted loop playsInline preload="metadata" style={style} aria-hidden="true" />
}

/* ── Pill CTA ─────────────────────────────────────────────────────── */
function PillButton({ onClick, label, srLabel }) {
  return (
    <button onClick={onClick} className="showcase-cta" aria-label={srLabel}>
      <span className="showcase-cta-dot" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17L17 7M17 7H8M17 7v9" />
        </svg>
      </span>
      {label}
    </button>
  )
}

export default function ProjectShowcase({ project, index, total, onOpen }) {
  const { theme } = useTheme()
  const reduce = useReducedMotion()
  const accentText = readableAccent(project.accent, theme)
  const s = project.showcase
  const Media = project.mockup

  const reveal = (delay = 0) => reduce ? {} : {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.7, delay, ease: EASE },
  }

  return (
    <article className="showcase" aria-labelledby={`showcase-title-${project.id}`}>
      {/* Statement headline */}
      <motion.header {...reveal()} style={{ marginBottom: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
        <p style={{ fontFamily: SANS, fontSize: '0.68rem', letterSpacing: '0.14em', color: accentText, fontWeight: 600, marginBottom: '0.9rem' }}>
          {project.number} / {String(total).padStart(2, '0')}
        </p>
        <h2 id={`showcase-title-${project.id}`} style={{
          fontFamily: SERIF, fontWeight: 400,
          fontSize: 'clamp(1.6rem, 3.6vw, 2.65rem)', lineHeight: 1.15, letterSpacing: '-0.02em',
          maxWidth: '30ch', textWrap: 'balance',
        }}>
          <span style={{ color: 'var(--color-text-primary)' }}>{project.title}.</span>{' '}
          <span style={{ color: 'var(--color-text-secondary)' }}>{s.statement}</span>
        </h2>
        <ul style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '0.35rem 0.9rem', marginTop: '0.85rem' }}>
          {s.tags.map(tag => (
            <li key={tag} style={{ fontFamily: SANS, fontSize: '0.75rem', color: 'var(--color-text-tertiary)' }}>#{tag}</li>
          ))}
        </ul>
      </motion.header>

      {/* Bento row */}
      <div className="showcase-bento">
        <motion.button
          {...reveal(0.05)}
          onClick={onOpen}
          className="showcase-visual"
          aria-label={`Open the ${project.title} case study`}
          style={{ background: s.background }}
        >
          <span className="showcase-media">
            <Media />
          </span>
          <span className="showcase-caption">
            <span style={{ display: 'block', fontFamily: SANS, fontWeight: 600, fontSize: '1rem', color: '#fff', marginBottom: '0.35rem' }}>
              {project.title}
            </span>
            <span style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', fontFamily: SANS, fontSize: '0.8rem', color: 'rgba(255,255,255,0.82)' }}>
              <span>{project.category}</span>
              <span>{/^\d/.test(project.year) ? `Year: ${project.year}` : project.year}</span>
            </span>
          </span>
        </motion.button>

        <motion.div {...reveal(0.12)} className="showcase-summary">
          <p className="showcase-summary-quote">{s.summary}</p>
          <div>
            <p style={{ fontFamily: SANS, fontSize: '0.82rem', color: 'var(--color-text-tertiary)', marginBottom: '0.6rem' }}>
              Role: {project.role}
            </p>
            <p style={{ fontFamily: SANS, fontSize: '0.92rem', color: 'var(--color-text-primary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              {s.insight}
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <PillButton onClick={onOpen} label="View case study" srLabel={`View the ${project.title} case study`} />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Highlights */}
      <ul className="showcase-highlights">
        {s.highlights.map((h, i) => (
          <motion.li key={h.title} {...reveal(0.08 + i * 0.06)} className="showcase-highlight">
            <Icon name={h.icon} color={accentText} />
            <div>
              <p style={{ fontFamily: SANS, fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-primary)', marginBottom: '0.4rem' }}>
                {h.title}
              </p>
              <p style={{ fontFamily: SANS, fontSize: '0.82rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                {h.detail}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>

      {index < total - 1 && <div aria-hidden="true" className="showcase-divider" />}
    </article>
  )
}
