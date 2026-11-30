import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { EASE_OUT } from '../../config/motion'
import { pad2 } from '../../utils/format'
import InViewVideo from '../../components/common/InViewVideo'

function SlideMedia({ project }) {
  const hero = project.hero || {}
  if (hero.video) return <InViewVideo src={hero.video} className="slide-media-el" />
  if (hero.image) {
    return <img src={hero.image} alt="" className="slide-media-el" decoding="async" style={{ objectPosition: hero.position || '50% 50%' }} />
  }
  const Mockup = project.mockup
  return <Mockup />
}

/** One full-height project slide: brand gradient, framed product, big title. */
export default function ProjectSlide({ project, index, total, onOpen }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-2, 0, 2])

  return (
    <article
      ref={ref} className="slide" aria-labelledby={`slide-${project.id}`}
      onClick={onOpen} style={{ background: project.showcase?.background }}
    >
      <span className="slide-edge slide-edge-l mono">{project.number} / {pad2(total)}</span>
      <span className="slide-edge slide-edge-r mono">{project.year}</span>
      {project.status && (
        <span className="status-pill mono slide-status"><span className="status-pill-dot" aria-hidden="true" />{project.status}</span>
      )}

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
        transition={{ duration: 0.8, ease: EASE_OUT }}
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
