import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../useTheme.js'
import { readableAccent } from '../utils/color.js'

/*
 * Data-driven content blocks for richer case studies.
 * A project opts in by providing `sections: [{ type, ... }]`; CaseStudyView
 * renders these between the overview row and the Outcome section.
 */

const SERIF = "'DM Serif Display', serif"
const SANS = "'Inter', sans-serif"
const CONTAINER = { maxWidth: '1100px', margin: '0 auto', padding: 'clamp(2.5rem, 5vw, 5rem) clamp(1rem, 4vw, 2.5rem)' }
const BODY = { fontSize: '1rem', color: 'var(--color-text-secondary)', fontFamily: SANS, lineHeight: 1.9 }

function Label({ text, color }) {
  return (
    <p style={{
      fontSize: '0.58rem', letterSpacing: '0.16em', textTransform: 'uppercase',
      color, fontWeight: 600, marginBottom: '1.25rem', fontFamily: SANS,
    }}>
      {text}
    </p>
  )
}

function Heading({ children }) {
  return (
    <h2 style={{
      fontFamily: SERIF, fontWeight: 400,
      fontSize: 'clamp(1.6rem, 3.6vw, 2.6rem)', lineHeight: 1.15, letterSpacing: '-0.02em',
      color: 'var(--color-text-primary)', marginBottom: '1.5rem', maxWidth: '30ch', textWrap: 'balance',
    }}>
      {children}
    </h2>
  )
}

function Paragraphs({ body }) {
  const list = Array.isArray(body) ? body : body ? [body] : []
  return list.map((p, i) => (
    <p key={i} style={{ ...BODY, marginTop: i ? '1.25rem' : 0 }}>{p}</p>
  ))
}

function Divider() {
  return <div style={{ height: '1px', background: 'var(--color-border)', margin: '0 2.5rem' }} />
}

/* ── Lightbox ─────────────────────────────────────────────────────── */

function Lightbox({ image, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!image) return
    const prev = document.activeElement
    closeRef.current?.focus()
    const onKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); prev?.focus?.() }
  }, [image, onClose])

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          role="dialog" aria-modal="true" aria-label={image.alt}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0, zIndex: 300,
            background: 'rgba(0, 0, 0, 0.9)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 'clamp(0.75rem, 3vw, 2.5rem)', cursor: 'zoom-out',
          }}
        >
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close enlarged image"
            style={{
              position: 'absolute', top: '1rem', right: '1rem',
              width: '44px', height: '44px', borderRadius: '50%',
              background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <motion.img
            src={image.src} alt={image.alt}
            initial={{ scale: 0.96 }} animate={{ scale: 1 }} exit={{ scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: '8px', background: '#ffffff' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ── Blocks ───────────────────────────────────────────────────────── */

function TextBlock({ section, labelColor }) {
  return (
    <div style={CONTAINER}>
      <Label text={section.label} color={labelColor} />
      {section.heading && <Heading>{section.heading}</Heading>}
      <Paragraphs body={section.body} />
    </div>
  )
}

function StatsBlock({ section, labelColor, accentText }) {
  return (
    <div style={CONTAINER}>
      <Label text={section.label} color={labelColor} />
      {section.heading && <Heading>{section.heading}</Heading>}
      {section.body && <div style={{ marginBottom: '2.5rem' }}><Paragraphs body={section.body} /></div>}
      <div className="cs-four-col" style={{ display: 'grid', gap: '1rem' }}>
        {section.items.map(item => (
          <div key={item.label} style={{
            padding: '1.75rem 1.5rem',
            border: '1px solid var(--color-border)', borderRadius: '14px',
            background: 'var(--color-bg-subtle)',
            display: 'flex', flexDirection: 'column',
          }}>
            <p style={{ fontFamily: SERIF, fontSize: 'clamp(1.75rem, 3.4vw, 2.5rem)', color: accentText, lineHeight: 1, marginBottom: '0.85rem' }}>
              {item.value}
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', fontFamily: SANS, lineHeight: 1.5, flex: 1 }}>
              {item.label}
            </p>
            {item.source && (
              <p style={{ fontSize: '0.68rem', color: 'var(--color-text-tertiary)', fontFamily: SANS, marginTop: '0.85rem', letterSpacing: '0.02em' }}>
                Source: {item.source}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function QuoteBlock({ section, labelColor, accent, accentText }) {
  return (
    <div style={CONTAINER}>
      <Label text={section.label} color={labelColor} />
      <p style={{ ...BODY, maxWidth: '68ch', marginBottom: '2.25rem' }}>{section.body}</p>
      <blockquote style={{
        margin: 0, paddingLeft: 'clamp(1rem, 2.5vw, 1.75rem)',
        borderLeft: `3px solid ${accent}`,
      }}>
        <p style={{
          fontFamily: SERIF, fontSize: 'clamp(1.35rem, 3vw, 2.1rem)', lineHeight: 1.3,
          color: 'var(--color-text-primary)', letterSpacing: '-0.01em',
        }}>
          {section.quote}
        </p>
        {section.cite && (
          <p style={{ fontSize: '0.72rem', color: accentText, fontFamily: SANS, marginTop: '1rem', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>
            {section.cite}
          </p>
        )}
      </blockquote>
    </div>
  )
}

function PairsBlock({ section, labelColor, accentText }) {
  return (
    <div style={CONTAINER}>
      <Label text={section.label} color={labelColor} />
      {section.heading && <Heading>{section.heading}</Heading>}
      {section.body && <div style={{ marginBottom: '2.5rem' }}><Paragraphs body={section.body} /></div>}
      <div className="cs-two-col" style={{ display: 'grid', gap: '1rem' }}>
        {section.items.map(item => (
          <div key={item.feature} style={{
            padding: '1.5rem',
            border: '1px solid var(--color-border)', borderRadius: '14px',
            background: 'var(--color-bg-subtle)',
          }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-tertiary)', fontFamily: SANS, lineHeight: 1.5, marginBottom: '0.75rem' }}>
              {item.problem}
            </p>
            <p style={{ fontFamily: SANS, fontWeight: 600, fontSize: '0.95rem', color: accentText, marginBottom: '0.4rem', display: 'flex', gap: '0.45rem', alignItems: 'baseline' }}>
              <span aria-hidden="true">→</span>{item.feature}
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', fontFamily: SANS, lineHeight: 1.65 }}>
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function GalleryBlock({ section, labelColor, onOpen }) {
  const twoUp = section.columns === 2
  return (
    <div style={CONTAINER}>
      <Label text={section.label} color={labelColor} />
      {section.heading && <Heading>{section.heading}</Heading>}
      {section.body && <div style={{ marginBottom: '2.5rem' }}><Paragraphs body={section.body} /></div>}
      <div className={twoUp ? 'cs-two-col' : undefined} style={{ display: 'grid', gap: twoUp ? '1.25rem' : '2rem' }}>
        {section.images.map(img => (
          <figure key={img.src} style={{ margin: 0 }}>
            <button
              onClick={() => onOpen(img)}
              aria-label={`Enlarge image: ${img.alt}`}
              className="cs-zoomable"
              style={{
                display: 'block', width: '100%', padding: 0, cursor: 'zoom-in',
                border: '1px solid var(--color-border)', borderRadius: '12px',
                overflow: 'hidden', background: 'var(--color-bg-subtle)',
              }}
            >
              <img
                src={img.src} alt={img.alt}
                loading="lazy" decoding="async"
                width={img.width || 1600} height={img.height || 900}
                /* Some exported slides have transparent backgrounds: back them with white so dark text stays legible in dark mode */
                style={{ display: 'block', width: '100%', height: 'auto', background: '#ffffff' }}
              />
            </button>
            {img.caption && (
              <figcaption style={{ fontSize: '0.78rem', color: 'var(--color-text-tertiary)', fontFamily: SANS, lineHeight: 1.55, marginTop: '0.75rem' }}>
                {img.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  )
}

function ColumnsBlock({ section, labelColor, accentText }) {
  return (
    <div style={CONTAINER}>
      <Label text={section.label} color={labelColor} />
      {section.heading && <Heading>{section.heading}</Heading>}
      {section.body && <div style={{ marginBottom: '2.5rem' }}><Paragraphs body={section.body} /></div>}
      <div className="cs-two-col" style={{ display: 'grid', gap: 'clamp(1.5rem, 4vw, 3rem)' }}>
        {section.columns.map((col, ci) => (
          <div key={col.title}>
            <p style={{
              fontFamily: SANS, fontWeight: 600, fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase',
              color: ci === 0 ? accentText : 'var(--color-text-tertiary)',
              paddingBottom: '0.85rem', borderBottom: '1px solid var(--color-border-strong)', marginBottom: '0.25rem',
            }}>
              {col.title}
            </p>
            {col.items.map(item => (
              <div key={item.title} style={{ padding: '1.1rem 0', borderBottom: '1px solid var(--color-border)' }}>
                <p style={{ fontFamily: SANS, fontWeight: 600, fontSize: '0.92rem', color: 'var(--color-text-primary)', marginBottom: '0.35rem' }}>
                  {item.title}
                </p>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', fontFamily: SANS, lineHeight: 1.65 }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

const BLOCKS = {
  text: TextBlock,
  stats: StatsBlock,
  quote: QuoteBlock,
  pairs: PairsBlock,
  gallery: GalleryBlock,
  columns: ColumnsBlock,
}

export default function CaseStudySections({ sections, accent }) {
  const { theme } = useTheme()
  const accentText = readableAccent(accent, theme)
  const [openImage, setOpenImage] = useState(null)
  const closeImage = useCallback(() => setOpenImage(null), [])

  return (
    <>
      {sections.map((section, i) => {
        const Block = BLOCKS[section.type]
        if (!Block) return null
        return (
          <div key={`${section.type}-${i}`}>
            <Block
              section={section}
              accent={accent}
              accentText={accentText}
              labelColor={accentText}
              onOpen={setOpenImage}
            />
            <Divider />
          </div>
        )
      })}
      <Lightbox image={openImage} onClose={closeImage} />
    </>
  )
}
