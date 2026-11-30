import { useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { PROJECTS } from '../data/projects'
import InViewVideo from './InViewVideo'
import CaseStudy from './CaseStudy'

/*
 * Work: a stack of full-height project slides inside the right panel.
 * Each slide shows the project's hero media with a short overlay and a
 * "See details" control; opening one swaps in the editorial case study.
 */

const EASE = [0.22, 1, 0.36, 1]

function SlideMedia({ project }) {
  const h = project.hero || {}
  if (h.video) return <InViewVideo src={h.video} className="slide-media-el" />
  if (h.image) {
    return (
      <img
        src={h.image} alt="" className="slide-media-el" decoding="async"
        style={{ objectPosition: h.position || '50% 50%' }}
      />
    )
  }
  const Mockup = project.mockup
  return <Mockup />
}

function Slide({ project, index, total, onOpen }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-2, 0, 2])

  return (
    <article
      ref={ref} className="slide" aria-labelledby={`slide-${project.id}`}
      onClick={onOpen}
      style={{ background: project.showcase?.background }}
    >
      <span className="slide-edge slide-edge-l mono">{project.number} / {String(total).padStart(2, '0')}</span>
      <span className="slide-edge slide-edge-r mono">{project.year}</span>

      <div className="slide-stage" aria-hidden="true">
        <motion.div className="slide-frame" style={reduce ? undefined : { y, rotate }}>
          <SlideMedia project={project} />
        </motion.div>
      </div>

      <motion.div
        className="slide-copy"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <h2 id={`slide-${project.id}`} className="slide-title">{project.title}</h2>
        <div className="slide-aside">
          <p className="mono slide-cat">{project.category}</p>
          {project.showcase?.statement && <p className="slide-statement">{project.showcase.statement}</p>}
          <button className="slide-cta mono" onClick={e => { e.stopPropagation(); onOpen() }}>
            <span className="slide-cta-sq" aria-hidden="true" />
            See details
            <span className="sr-only"> of {project.title}, project {index + 1} of {total}</span>
          </button>
        </div>
      </motion.div>
    </article>
  )
}

export default function Work({ activeId, onOpen, onClose }) {
  const active = activeId !== null ? PROJECTS.find(p => p.id === activeId) : null
  const i = active ? PROJECTS.indexOf(active) : -1
  const next = active ? PROJECTS[(i + 1) % PROJECTS.length] : null

  return (
    <AnimatePresence mode="wait">
      {!active ? (
        <motion.div
          key="slides" className="slides"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="sr-only">Selected work</h1>
          {PROJECTS.map((p, idx) => (
            <Slide key={p.id} project={p} index={idx} total={PROJECTS.length} onOpen={() => onOpen(p.id)} />
          ))}
        </motion.div>
      ) : (
        <CaseStudy
          key={active.id}
          project={active}
          total={PROJECTS.length}
          onBack={onClose}
          onNext={() => onOpen(next.id)}
          nextProject={next}
        />
      )}
    </AnimatePresence>
  )
}
