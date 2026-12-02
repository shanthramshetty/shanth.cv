import { useCallback, useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { useTheme } from '../../hooks/useTheme'
import { readableAccent } from '../../utils/color'
import { pad2 } from '../../utils/format'
import { EASE_OUT as EASE } from '../../config/motion'
import Lightbox from '../../components/common/Lightbox'
import { BLOCKS } from './blocks'
import CaseStudySection from './CaseStudySection'
import CaseStudyCover from './CaseStudyCover'

/*
 * Editorial case-study page:
 * oversized title → ruled meta → cover → numbered sections → outcome → next project.
 * Section content comes from `project.sections` (see ./blocks.jsx); projects
 * without sections are mapped from overview / problem / approach.
 */

function ProgressBar({ color }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return <motion.div aria-hidden="true" className="cs2-progress" style={{ scaleX, background: color }} />
}

function legacySections(p) {
  if (p.overview) return [{ type: 'text', label: 'The project', body: p.overview }]
  return [
    { type: 'text', label: 'Challenge', body: p.problem },
    { type: 'text', label: 'Approach', body: p.approach },
  ].filter(s => s.body)
}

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
  const allMeta = [...meta, { label: 'Year', value: project.year }, ...(project.status ? [{ label: 'Status', value: project.status }] : [])]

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

      {/* Sticks under the top nav while reading, so "All work" is always one click away. */}
      <div className="cs2-sticky">
        <div className="cs2-wrap">
          <div className="cs2-kicker cs2-mono">
            <button onClick={onBack} className="cs2-back">
              <span aria-hidden="true">←</span> All work
            </button>
            <span>Case study {project.number} / {pad2(total)}</span>
            <span className="cs2-kicker-cat">{project.category}</span>
          </div>
        </div>
      </div>

      <header className="cs2-wrap cs2-hero">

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

      <CaseStudyCover project={project} />

      <div className="cs2-wrap">
        {sections.map((s, i) => {
          const Block = BLOCKS[s.type]
          if (!Block) return null
          const { body, wide } = Block({ s, accent: project.accent, accentText, onOpen: setOpenImage, fig })
          return <CaseStudySection key={i} index={i + 1} label={s.label} wide={wide}>{body}</CaseStudySection>
        })}

        {project.metrics?.length > 0 && (
          <CaseStudySection
            index={sections.length + 1}
            label="Outcome"
            wide={BLOCKS.stats({ s: { items: project.metrics }, accentText }).wide}
          >
            <p className="cs2-lead">{project.outcome}</p>
          </CaseStudySection>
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
