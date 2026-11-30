import { useState, useEffect, useRef, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import LeftPanel from './layout/LeftPanel'
import TopNav from './layout/TopNav'
import Loader from './components/common/Loader'
import Cursor from './components/common/Cursor'
import WorkPage from './features/work/WorkPage'
import AboutPage from './features/about/AboutPage'
import PostOfficePage from './features/post-office/PostOfficePage'
import InboxPage from './features/post-office/InboxPage'
import { PROJECTS } from './content/projects'
import { useHashRoute } from './hooks/useHashRoute'

const INBOX_ROUTE = '/post-office/inbox'

/** Cross-fade wrapper for page changes inside the right panel. */
const PageFade = ({ children }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
    {children}
  </motion.div>
)

export default function App() {
  const [page, setPage] = useState('work') // 'work' | 'about' | 'post'
  const [activeId, setActiveId] = useState(null)
  const [loaded, setLoaded] = useState(false)
  const lenisRef = useRef(null)
  const hash = useHashRoute()
  const inInbox = hash === INBOX_ROUTE

  // Smooth scrolling (skipped for reduced motion).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    lenisRef.current = lenis
    let rafId
    const raf = time => { lenis.raf(time); rafId = requestAnimationFrame(raf) }
    rafId = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(rafId); lenis.destroy() }
  }, [])

  const toTop = () => (lenisRef.current ? lenisRef.current.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0))
  const leaveInbox = () => {
    if (!window.location.hash) return
    history.replaceState(null, '', window.location.pathname)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  }

  const navigate = useCallback(next => { toTop(); setActiveId(null); setPage(next) }, [])
  const openProject = useCallback(id => { toTop(); setPage('work'); setActiveId(id) }, [])
  const closeProject = useCallback(() => { toTop(); setActiveId(null) }, [])

  const project = activeId !== null ? PROJECTS.find(p => p.id === activeId) : null
  const view = inInbox ? 'post' : page

  return (
    <>
      <Loader onStart={() => setLoaded(true)} />
      <Cursor />

      {loaded && (
        <motion.div
          className="shell"
          data-view={view === 'work' && !project ? 'work' : 'read'}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}
        >
          <a href="#main" className="skip-link">Skip to content</a>
          <LeftPanel page={view} project={inInbox ? null : project} total={PROJECTS.length} />
          <TopNav page={view} onNavigate={next => { leaveInbox(); navigate(next) }} />

          <main id="main" className={`panel panel-main panel-main-${project && !inInbox ? 'project' : view}`}>
            <AnimatePresence mode="wait">
              {inInbox ? (
                <PageFade key="inbox"><InboxPage onExit={() => { leaveInbox(); navigate('post') }} /></PageFade>
              ) : page === 'post' ? (
                <PageFade key="post"><PostOfficePage onOpenProject={openProject} /></PageFade>
              ) : page === 'about' ? (
                <PageFade key="about"><AboutPage /></PageFade>
              ) : (
                <PageFade key="work"><WorkPage activeId={activeId} onOpen={openProject} onClose={closeProject} /></PageFade>
              )}
            </AnimatePresence>
          </main>
        </motion.div>
      )}
    </>
  )
}
