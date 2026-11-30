import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, useMotionTemplate } from 'framer-motion'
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

/**
 * One full-height project slide. As it scrolls into view it grows from a
 * centred card to the full panel (clip-path inset), and its copy fades in
 * once it has opened up. Motion is skipped for reduced-motion users.
 */
export default function ProjectSlide({ project, index, total, onOpen }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-2, 0, 2])

  // Opening: 0 when the slide's top enters the viewport, 1 when it reaches the top.
  const { scrollYProgress: open } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const side = useTransform(open, [0, 1], [26, 0])
  const vert = useTransform(open, [0, 1], [16, 0])
  const radius = useTransform(open, [0, 1], [28, 14])
  const clip = useMotionTemplate`inset(${vert}% ${side}% ${vert}% ${side}% round ${radius}px)`
  const copyOpacity = useTransform(open, [0.55, 0.95], [0, 1])
  const stageScale = useTransform(open, [0, 1], [0.62, 1])

  return (
    <article
      ref={ref} className="slide" aria-labelledby={`slide-${project.id}`}
      onClick={onOpen}
    >
      <motion.div
        className="slide-bg" aria-hidden="true"
        style={{ background: project.showcase?.background, ...(reduce ? {} : { clipPath: clip }) }}
      />
      <motion.span className="slide-edge slide-edge-l mono" style={reduce ? undefined : { opacity: copyOpacity }}>{project.number} / {pad2(total)}</motion.span>
      <motion.span className="slide-edge slide-edge-r mono" style={reduce ? undefined : { opacity: copyOpacity }}>{project.year}</motion.span>
      {project.status && (
        <motion.span className="status-pill mono slide-status" style={reduce ? undefined : { opacity: copyOpacity }}><span className="status-pill-dot" aria-hidden="true" />{project.status}</motion.span>
      )}

      <motion.div className="slide-stage" aria-hidden="true" style={reduce ? undefined : { scale: stageScale }}>
        <motion.div className="slide-frame" style={reduce ? undefined : { y, rotate }}>
          <SlideMedia project={project} />
        </motion.div>
      </motion.div>

      <motion.div className="slide-copy" style={reduce ? undefined : { opacity: copyOpacity }}>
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
