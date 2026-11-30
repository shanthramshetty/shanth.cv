import { useState, useEffect, useRef, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import { LeftPanel, TopNav } from './components/Shell'
import Work from './components/Work'
import About from './components/About'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import { PROJECTS } from './data/projects'
import './App.css'

export default function App() {
  const [page, setPage] = useState('work')
  const [activeId, setActiveId] = useState(null)
  const [loaded, setLoaded] = useState(false)
  const lenisRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    lenisRef.current = lenis
    let rafId
    const raf = time => { lenis.raf(time); rafId = requestAnimationFrame(raf) }
    rafId = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(rafId); lenis.destroy() }
  }, [])

  const toTop = () => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }

  const navigate = useCallback(next => { toTop(); setActiveId(null); setPage(next) }, [])
  const openProject = useCallback(id => { toTop(); setPage('work'); setActiveId(id) }, [])
  const closeProject = useCallback(() => { toTop(); setActiveId(null) }, [])

  const project = activeId !== null ? PROJECTS.find(p => p.id === activeId) : null

  return (
    <>
      <Loader onStart={() => setLoaded(true)} />
      <Cursor />

      {loaded && (
        <motion.div
          className="shell"
          data-view={page === 'work' && !project ? 'work' : 'read'}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <a href="#main" className="skip-link">Skip to content</a>
          <LeftPanel page={page} project={project} total={PROJECTS.length} />
          <TopNav page={page} onNavigate={navigate} />

          <main id="main" className={`panel panel-main panel-main-${project ? 'project' : page}`}>
            <AnimatePresence mode="wait">
              {page === 'about' ? (
                <motion.div
                  key="about"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <About />
                </motion.div>
              ) : (
                <motion.div
                  key="work"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <Work activeId={activeId} onOpen={openProject} onClose={closeProject} />
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </motion.div>
      )}
    </>
  )
}
