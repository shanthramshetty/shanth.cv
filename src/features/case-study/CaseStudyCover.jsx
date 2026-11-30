import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/** Cover media (video, image or project art) that settles into place on scroll. */
export default function CaseStudyCover({ project }) {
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
