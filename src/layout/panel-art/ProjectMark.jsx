import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { projectMedia, projectSections } from '../../content/projectMedia'
import InViewVideo from '../../components/common/InViewVideo'
import { pad2 } from '../../utils/format'

const CYCLE_MS = 3600

/** Live preview that cycles through the project's own screens. */
function Preview({ project }) {
  const reduce = useReducedMotion()
  const media = useMemo(() => projectMedia(project), [project])
  const [i, setI] = useState(0)

  useEffect(() => {
    if (reduce || media.length < 2) return
    const id = setTimeout(() => setI(n => (n + 1) % media.length), CYCLE_MS)
    return () => clearTimeout(id)
  }, [i, media.length, reduce])

  if (!media.length) {
    if (project.video) return <div className="dossier-screen"><InViewVideo src={project.video} className="dossier-media" /></div>
    const Mockup = project.mockup
    return <div className="dossier-screen" style={{ background: project.showcase?.background }}><div className="dossier-art"><Mockup /></div></div>
  }

  const m = media[i]
  return (
    <div className="dossier-screen" style={{ background: project.showcase?.background }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.img
          key={m.src}
          src={m.src} alt="" decoding="async"
          className={m.kind === 'phone' ? 'dossier-media dossier-phone' : 'dossier-media'}
          initial={reduce ? false : { opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </AnimatePresence>
      <span className="mono dossier-count">{pad2(i + 1)} / {pad2(media.length)}</span>
    </div>
  )
}

/** Tracks which case-study section is in view. */
function useActiveSection(count) {
  const [active, setActive] = useState(1)
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.cs2-section'))
    if (!els.length) return
    const io = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]) setActive(Number(visible[0].target.id.replace('cs-sec-', '')))
    }, { rootMargin: '-35% 0px -55% 0px' })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [count])
  return active
}

/** Case-study side panel: title, live screen preview, section index, reading progress. */
export default function ProjectMark({ project, total }) {
  const sections = useMemo(() => projectSections(project), [project])
  const active = useActiveSection(sections.length)
  const tocRef = useRef(null)

  // Keep the active section visible inside the (scrollable) index.
  useEffect(() => {
    const list = tocRef.current
    const item = list?.querySelector('.is-on')
    if (!list || !item) return
    const lr = list.getBoundingClientRect(), ir = item.getBoundingClientRect()
    const top = list.scrollTop + (ir.top - lr.top) - list.clientHeight / 2 + ir.height / 2
    list.scrollTo({ top, behavior: 'smooth' })
  }, [active])
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })

  const jump = n => document.getElementById(`cs-sec-${n}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <div className="dossier">
      <div className="dossier-head">
        <p className="mono dossier-kicker"><span className="dossier-dot" aria-hidden="true" />Case study {project.number} <span>/ {pad2(total)}</span></p>
        <p className="dossier-title">{project.title}</p>
        <ul className="dossier-tags" aria-label="Project details">
          {[...project.category.split(' · '), project.year].map(t => <li key={t} className="mono">{t}</li>)}
          {project.status && <li className="mono dossier-tag-status"><span className="status-pill-dot" aria-hidden="true" />{project.status}</li>}
        </ul>
      </div>

      <Preview project={project} />

      <nav className="dossier-toc" aria-label="Case study sections" ref={tocRef}>
        <ol>
          {sections.map((label, n) => (
            <li key={label + n}>
              <button className={active === n + 1 ? 'is-on' : undefined} onClick={() => jump(n + 1)} aria-current={active === n + 1 ? 'true' : undefined}>
                <span className="mono">{pad2(n + 1)}</span>{label}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="dossier-progress" aria-hidden="true"><motion.span style={{ scaleX: progress }} /></div>
    </div>
  )
}
