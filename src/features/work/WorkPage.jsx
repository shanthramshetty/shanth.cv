import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS } from '../../content/projects'
import CaseStudy from '../case-study/CaseStudy'
import WorkCarousel from './WorkCarousel'

/** Work: the project carousel, or the open case study. */
export default function WorkPage({ activeId, onOpen, onClose }) {
  const active = activeId !== null ? PROJECTS.find(p => p.id === activeId) : null
  const next = active ? PROJECTS[(PROJECTS.indexOf(active) + 1) % PROJECTS.length] : null
  // Remembered across opening a case study, so closing it returns to that project.
  const [index, setIndex] = useState(0)
  const open = id => { setIndex(PROJECTS.findIndex(p => p.id === id)); onOpen(id) }

  return (
    <AnimatePresence mode="wait">
      {!active ? (
        <motion.div key="slides" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <WorkCarousel index={index} setIndex={setIndex} onOpen={open} />
        </motion.div>
      ) : (
        <CaseStudy
          key={active.id} project={active} total={PROJECTS.length}
          onBack={onClose} onNext={() => open(next.id)} nextProject={next}
        />
      )}
    </AnimatePresence>
  )
}
