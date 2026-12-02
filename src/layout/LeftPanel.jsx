import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useTheme } from '../hooks/useTheme'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useNow } from '../hooks/useNow'
import { timeParts } from '../utils/format'
import { SITE } from '../config/site'
import { EASE_OUT } from '../config/motion'
import Dial from './panel-art/Dial'
import JourneyBook from './panel-art/JourneyBook'
import ProjectMark from './panel-art/ProjectMark'
import Mailbox from './panel-art/Mailbox'

/** Pick the illustration for the current view. */
function PanelArt({ page, project, total }) {
  if (project) return <ProjectMark project={project} total={total} />
  if (page === 'about') return <JourneyBook />
  if (page === 'post') return <Mailbox />
  return <Dial />
}

/** Phone-only header for the clock: icon, location, live time and a chevron. */
function ClockToggle({ open, onToggle }) {
  const { h, m } = timeParts(useNow(), SITE.timeZone)
  return (
    <button
      className="clock-toggle mono" onClick={onToggle}
      aria-expanded={open} aria-controls="panel-clock"
    >
      <svg className="clock-toggle-icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
      </svg>
      <span className="clock-toggle-loc">{SITE.location}</span>
      <span className="clock-toggle-time">{h}:{m}</span>
      <span className="sr-only">{open ? 'Hide' : 'Show'} the local clock</span>
      <svg className="clock-toggle-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
    </button>
  )
}

/** Sticky left panel: location, view-specific art, theme + status controls. */
export default function LeftPanel({ page, project, total }) {
  const { theme, toggleTheme } = useTheme()
  const view = project ? `p-${project.id}` : page
  const reduce = useReducedMotion()
  // Phones only: the clock collapses behind a toggle so the work shows first.
  const phone = useMediaQuery('(max-width: 767px)')
  const collapsible = phone && !project && page === 'work'
  const [clockOpen, setClockOpen] = useState(false)
  const art = (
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
  )

  return (
    <aside className={`panel panel-left panel-left-${project ? 'project' : page}${collapsible ? ' is-collapsible' : ''}${collapsible && !clockOpen ? ' is-collapsed' : ''}`} aria-label="Site info">
      {collapsible
        ? <ClockToggle open={clockOpen} onToggle={() => setClockOpen(o => !o)} />
        : <p className="mono panel-left-top">{SITE.location}</p>}

      {collapsible ? (
        <AnimatePresence initial={false}>
          {clockOpen && (
            <motion.div
              id="panel-clock" className="panel-left-art"
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.5, ease: EASE_OUT }}
            >
              {art}
            </motion.div>
          )}
        </AnimatePresence>
      ) : (
        <div className="panel-left-art">{art}</div>
      )}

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
