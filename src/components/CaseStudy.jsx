import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useTheme } from '../useTheme.js'
import { readableAccent } from '../utils/color.js'

/*
 * Editorial case-study page.
 * Layout: oversized title → ruled meta → cover → numbered sections
 * (sticky index on the left, content on the right) → outcome → next project.
 * Section content comes from `project.sections` (see BLOCKS below);
 * projects without sections are mapped from overview / problem / approach.
 */

const EASE = [0.22, 1, 0.36, 1]
const pad2 = n => String(n).padStart(2, '0')

/* ── Motion helpers ───────────────────────────────────────────────── */

function Reveal({ children, delay = 0, as = 'div', className, style }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  if (reduce) return <Tag className={className} style={style}>{children}</Tag>
  return (
    <Tag
      className={className} style={style}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

function ProgressBar({ color }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return <motion.div aria-hidden="true" className="cs2-progress" style={{ scaleX, background: color }} />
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
          className="cs2-lightbox"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <button ref={closeRef} onClick={onClose} className="cs2-lightbox-close" aria-label="Close enlarged image">Close</button>
          <motion.img
            src={image.src} alt={image.alt}
            initial={{ scale: 0.97, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ── Building blocks ──────────────────────────────────────────────── */

function Heading({ children }) {
  return children ? <h2 className="cs2-h">{children}</h2> : null
}

function Prose({ body, lead = true }) {
  const list = Array.isArray(body) ? body : body ? [body] : []
  return list.map((p, i) => (
    <p key={i} className={i === 0 && lead ? 'cs2-lead' : 'cs2-p'}>{p}</p>
  ))
}

function Figure({ img, index, onOpen, className = '' }) {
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

function Phone({ img, onOpen }) {
  return (
    <button className="cs2-phone" onClick={() => onOpen(img)} aria-label={`Enlarge screen: ${img.alt}`}>
      <img src={img.src} alt={img.alt} loading="lazy" decoding="async" width="402" height="874" />
    </button>
  )
}

/* Each block returns { body, wide } — `wide` spans the full section width */

const BLOCKS = {
  text: ({ s }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
  }),

  stats: ({ s, accentText }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <dl className="cs2-stats">
        {s.items.map((it, i) => (
          <Reveal key={it.label} delay={i * 0.06} className="cs2-stat">
            <dt style={{ color: accentText }}>{it.value}</dt>
            <dd>
              {it.label}
              {it.source && <span className="cs2-mono cs2-source">{it.source}</span>}
            </dd>
          </Reveal>
        ))}
      </dl>
    ),
  }),

  quote: ({ s, accent }) => ({
    body: (
      <>
        {s.body && <p className="cs2-lead">{s.body}</p>}
        <blockquote className="cs2-quote" style={{ '--q': accent }}>
          <p>{s.quote}</p>
          {s.cite && <footer className="cs2-mono">{s.cite}</footer>}
        </blockquote>
      </>
    ),
  }),

  pairs: ({ s }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <ol className="cs2-rows">
        <li className="cs2-row cs2-row-head cs2-mono" aria-hidden="true">
          <span /><span>Problem</span><span>Response</span>
        </li>
        {s.items.map((it, i) => (
          <Reveal as="li" key={it.feature} className="cs2-row" delay={i * 0.04}>
            <span className="cs2-mono cs2-idx">{pad2(i + 1)}</span>
            <span className="cs2-row-problem">{it.problem}</span>
            <span>
              <strong className="cs2-row-title">{it.feature}</strong>
              <span className="cs2-row-detail">{it.detail}</span>
            </span>
          </Reveal>
        ))}
      </ol>
    ),
  }),

  notes: ({ s }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <ol className="cs2-notes">
        {s.notes.map((n, i) => (
          <Reveal as="li" key={n.title} delay={(i % 2) * 0.05}>
            <span className="cs2-mono cs2-idx">{pad2(i + 1)}</span>
            <div>
              <p className="cs2-note-title">{n.title}</p>
              <p className="cs2-note-body">{n.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    ),
  }),

  tree: ({ s }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <div className="cs2-table" role="table" aria-label={s.label}>
        <div className="cs2-trow cs2-thead cs2-mono" role="row">
          <span role="columnheader" aria-hidden="true" />
          {s.columns.map(c => <span key={c.title} role="columnheader">{c.title}</span>)}
        </div>
        {s.rows.map((row, i) => (
          <Reveal key={row[0]} className="cs2-trow" delay={i * 0.04}>
            <span className="cs2-mono cs2-idx" aria-hidden="true">{pad2(i + 1)}</span>
            {row.map((cell, ci) => (
              <span key={ci} role="cell" className={`cs2-tcell cs2-tcell-${ci}`}>
                <span className="cs2-mono cs2-tlabel" aria-hidden="true">{s.columns[ci].title}</span>
                {cell}
              </span>
            ))}
          </Reveal>
        ))}
      </div>
    ),
  }),

  process: ({ s, accent }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <ol className="cs2-process" style={{ '--steps': s.steps.length, '--dot': accent }}>
        {s.steps.map((st, i) => (
          <Reveal as="li" key={st.title} delay={i * 0.07}>
            <span className="cs2-mono cs2-idx">{pad2(i + 1)}</span>
            <p className="cs2-process-title">{st.title}</p>
            <ul>{st.items.map(it => <li key={it}>{it}</li>)}</ul>
          </Reveal>
        ))}
      </ol>
    ),
  }),

  columns: ({ s, accentText }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <div className="cs2-cols">
        {s.columns.map((col, ci) => (
          <div key={col.title}>
            <p className="cs2-mono cs2-col-title" style={ci === 0 ? { color: accentText } : undefined}>{col.title}</p>
            <ul>
              {col.items.map(it => (
                <li key={it.title}>
                  <p className="cs2-note-title">{it.title}</p>
                  <p className="cs2-note-body">{it.body}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    ),
  }),

  gallery: ({ s, onOpen, fig }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <div className={`cs2-figs ${s.columns === 2 ? 'cs2-figs-2' : ''}`}>
        {s.images.map(img => <Reveal key={img.src}><Figure img={img} index={fig()} onOpen={onOpen} /></Reveal>)}
      </div>
    ),
  }),

  flow: ({ s, accent, onOpen }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <div className="cs2-band" style={{ '--band': accent }}>
        <ol className="cs2-flow" style={{ '--n': s.steps.length }}>
          {s.steps.map((st, i) => (
            <li key={st.title}>
              <Phone img={st} onOpen={onOpen} />
              <p className="cs2-mono cs2-idx">{pad2(i + 1)}</p>
              <p className="cs2-flow-title">{st.title}</p>
              {st.caption && <p className="cs2-flow-caption">{st.caption}</p>}
            </li>
          ))}
        </ol>
      </div>
    ),
  }),

  screens: ({ s, onOpen }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <ul className="cs2-screens">
        {s.screens.map((img, i) => (
          <Reveal as="li" key={img.src} delay={(i % 6) * 0.05}>
            <Phone img={img} onOpen={onOpen} />
            {img.caption && <p className="cs2-mono cs2-screen-cap">{img.caption}</p>}
          </Reveal>
        ))}
      </ul>
    ),
  }),
}

function Section({ index, label, children, wide }) {
  return (
    <section className="cs2-section">
      <div className="cs2-aside">
        <span className="cs2-mono cs2-idx">({pad2(index)})</span>
        <span className="cs2-mono">{label}</span>
      </div>
      <Reveal className="cs2-body">{children}</Reveal>
      {wide && <div className="cs2-wide">{wide}</div>}
    </section>
  )
}

/* ── Hero ─────────────────────────────────────────────────────────── */

function Cover({ project }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.035, 1])
  const media = project.video
    ? <video src={project.video} autoPlay muted loop playsInline aria-label={`${project.title} walkthrough`} />
    : project.cover
      ? <img src={project.cover.src} alt={project.cover.alt} width="2400" height="1350" fetchPriority="high" />
      : project.mockup && project.showcase
        ? <div className="cs2-cover-art" style={{ background: project.showcase.background }}><div><project.mockup /></div></div>
        : null
  if (!media) return null
  return (
    <div ref={ref} className="cs2-cover">
      <motion.div style={reduce ? undefined : { scale }} className="cs2-cover-inner">{media}</motion.div>
    </div>
  )
}

function legacySections(p) {
  if (p.overview) return [{ type: 'text', label: 'The project', body: p.overview }]
  return [
    { type: 'text', label: 'Challenge', body: p.problem },
    { type: 'text', label: 'Approach', body: p.approach },
  ].filter(s => s.body)
}

/* ── Page ─────────────────────────────────────────────────────────── */

export default function CaseStudy({ project, total, onBack, onNext, nextProject }) {
  const { theme } = useTheme()
  const accentText = readableAccent(project.accent, theme)
  const [openImage, setOpenImage] = useState(null)
  const closeImage = useCallback(() => setOpenImage(null), [])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [project.id])

  const sections = project.sections || legacySections(project)
  const meta = project.overviewFields || [
    { label: 'Role', value: project.role },
    { label: 'Client', value: project.client },
    { label: 'Duration', value: project.duration },
    { label: 'Tools', value: project.tools },
  ].filter(m => m.value && !(project.hideFields || []).includes(m.label))
  const allMeta = [...meta, { label: 'Year', value: project.year }]

  let figCount = 0
  const fig = () => ++figCount

  return (
    <motion.article
      key={project.id}
      className="cs2"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      transition={{ duration: 0.5 }}
    >
      <ProgressBar color={project.accent} />

      <header className="cs2-wrap cs2-hero">
        <div className="cs2-kicker cs2-mono">
          <button onClick={onBack} className="cs2-back">
            <span aria-hidden="true">←</span> All work
          </button>
          <span>Case study {project.number} / {pad2(total)}</span>
          <span className="cs2-kicker-cat">{project.category}</span>
        </div>

        <motion.h1
          className="cs2-title"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {project.title}
        </motion.h1>

        <div className="cs2-hero-grid">
          <motion.p
            className="cs2-tagline"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          >
            {project.tagline}
          </motion.p>
          <motion.dl
            className="cs2-meta"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {allMeta.map(m => (
              <div key={m.label}>
                <dt className="cs2-mono">{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
            {project.url && (
              <div>
                <dt className="cs2-mono">Live</dt>
                <dd>
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="cs2-link" style={{ color: accentText }}>
                    {project.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')} ↗
                  </a>
                </dd>
              </div>
            )}
          </motion.dl>
        </div>
      </header>

      <Cover project={project} />

      <div className="cs2-wrap">
        {sections.map((s, i) => {
          const Block = BLOCKS[s.type]
          if (!Block) return null
          const { body, wide } = Block({ s, accent: project.accent, accentText, onOpen: setOpenImage, fig })
          return <Section key={i} index={i + 1} label={s.label} wide={wide}>{body}</Section>
        })}

        {project.metrics?.length > 0 && (
          <Section
            index={sections.length + 1}
            label="Outcome"
            wide={BLOCKS.stats({ s: { items: project.metrics }, accentText }).wide}
          >
            <p className="cs2-lead">{project.outcome}</p>
          </Section>
        )}
      </div>

      {nextProject && (
        <button className="cs2-next" onClick={onNext} style={{ '--next': nextProject.accent }}>
          <span className="cs2-wrap cs2-next-inner">
            <span className="cs2-mono">Next case study · {nextProject.number}</span>
            <span className="cs2-next-title">
              {nextProject.title}
              <span className="cs2-next-arrow" aria-hidden="true">→</span>
            </span>
            <span className="cs2-next-cat">{nextProject.category}</span>
          </span>
        </button>
      )}

      <Lightbox image={openImage} onClose={closeImage} />
    </motion.article>
  )
}
