import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS } from '../../content/projects'
import CaseStudy from '../case-study/CaseStudy'
import ProjectSlide from './ProjectSlide'

/** Work: the project slides, or the open case study. */
export default function WorkPage({ activeId, onOpen, onClose }) {
  const active = activeId !== null ? PROJECTS.find(p => p.id === activeId) : null
  const next = active ? PROJECTS[(PROJECTS.indexOf(active) + 1) % PROJECTS.length] : null

  return (
    <AnimatePresence mode="wait">
      {!active ? (
        <motion.div key="slides" className="slides" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <h1 className="sr-only">Selected work</h1>
          {PROJECTS.map((p, i) => (
            <ProjectSlide key={p.id} project={p} index={i} total={PROJECTS.length} onOpen={() => onOpen(p.id)} />
          ))}
        </motion.div>
      ) : (
        <CaseStudy
          key={active.id} project={active} total={PROJECTS.length}
          onBack={onClose} onNext={() => onOpen(next.id)} nextProject={next}
        />
      )}
    </AnimatePresence>
  )
}
