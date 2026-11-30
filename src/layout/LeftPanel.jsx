import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../hooks/useTheme'
import { SITE } from '../config/site'
import { EASE_OUT } from '../config/motion'
import Dial from './panel-art/Dial'
import OrbitPortrait from './panel-art/OrbitPortrait'
import ProjectMark from './panel-art/ProjectMark'
import Mailbox from './panel-art/Mailbox'

/** Pick the illustration for the current view. */
function PanelArt({ page, project, total }) {
  if (project) return <ProjectMark project={project} total={total} />
  if (page === 'about') return <OrbitPortrait />
  if (page === 'post') return <Mailbox />
  return <Dial />
}

/** Sticky left panel: location, view-specific art, theme + status controls. */
export default function LeftPanel({ page, project, total }) {
  const { theme, toggleTheme } = useTheme()
  const view = project ? `p-${project.id}` : page

  return (
    <aside className={`panel panel-left panel-left-${project ? 'project' : page}`} aria-label="Site info">
      <p className="mono panel-left-top">{SITE.location}</p>

      <div className="panel-left-art">
        <AnimatePresence mode="wait">
          <motion.div
            key={view} className="panel-left-art-inner"
            initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <PanelArt page={page} project={project} total={total} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="panel-left-foot mono">
        <button onClick={toggleTheme} className="invert-btn" aria-pressed={theme === 'dark'}>
          <span className="invert-swatch" aria-hidden="true" />
          Invert color
        </button>
        <span className="status"><span className="status-dot" aria-hidden="true" />Open to work</span>
      </div>
    </aside>
  )
}
