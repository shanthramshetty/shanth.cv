import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { POSTCARD_EVENTS } from '../../features/post-office/postOffice.constants'
import { EASE_OUT } from '../../config/motion'

/**
 * Post Office art: a pillar box with a peeking postcard. The flag flips up
 * and a letter drops in whenever a postcard is sent; clicking the box jumps
 * to the postcard writer.
 */
export default function Mailbox() {
  const reduce = useReducedMotion()
  const [mail, setMail] = useState(0)

  useEffect(() => {
    const onSent = () => setMail(m => m + 1)
    window.addEventListener(POSTCARD_EVENTS.sent, onSent)
    return () => window.removeEventListener(POSTCARD_EVENTS.sent, onSent)
  }, [])

  const write = () => window.dispatchEvent(new CustomEvent(POSTCARD_EVENTS.compose))

  return (
    <div className="mailbox">
      <motion.button
        type="button" className="mailbox-btn" onClick={write}
        aria-label="Write a postcard"
        animate={reduce ? undefined : { rotate: [-1.2, 1.2, -1.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '50%', originY: '100%' }}
        whileHover="hover"
      >
        <svg viewBox="0 0 260 340" aria-hidden="true">
          <defs>
            <linearGradient id="mb-shine" x1="0" x2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
              <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#000" stopOpacity="0.18" />
            </linearGradient>
          </defs>

          <ellipse cx="130" cy="326" rx="70" ry="8" className="mb-shadow" />
          <rect x="116" y="214" width="28" height="110" rx="4" className="mb-post" />

          {/* peeking postcard, nudges out on hover */}
          <motion.g variants={{ hover: { y: -12, rotate: -4 } }} transition={{ type: 'spring', stiffness: 300, damping: 14 }}>
            <rect x="92" y="86" width="76" height="46" rx="3" className="mb-card" transform="rotate(-6 130 109)" />
            <rect x="148" y="90" width="12" height="14" className="mb-card-stamp" transform="rotate(-6 130 109)" />
          </motion.g>

          {/* body */}
          <path d="M44 132 a86 86 0 0 1 172 0 v86 h-172 z" className="mb-body" />
          <path d="M44 132 a86 86 0 0 1 172 0 v86 h-172 z" fill="url(#mb-shine)" />
          <rect x="84" y="120" width="92" height="12" rx="6" className="mb-slot" />
          <rect x="70" y="148" width="120" height="62" rx="6" className="mb-door" />
          <text x="130" y="176" textAnchor="middle" className="mb-label">POST</text>
          <text x="130" y="196" textAnchor="middle" className="mb-sub">SINCE 2026</text>
          <circle cx="178" cy="179" r="4" className="mb-handle" />
          <rect x="36" y="214" width="188" height="14" rx="4" className="mb-base" />

          {/* flag: lies flat by default, flips up when mail arrives */}
          <motion.g
            style={{ originX: '214px', originY: '170px' }}
            initial={false}
            animate={{ rotate: mail > 0 ? -90 : 0 }}
            transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 200, damping: 11 }}
          >
            <rect x="210" y="166" width="54" height="8" rx="3" className="mb-flag-pole" />
            <circle cx="214" cy="170" r="5" className="mb-handle" />
            <path d="M244 148 h24 v18 h-24 z" className="mb-flag" />
          </motion.g>

          <AnimatePresence>
            {mail > 0 && !reduce && (
              <motion.g
                key={mail}
                initial={{ y: -150, opacity: 0, rotate: -14 }}
                animate={{ y: 0, opacity: [0, 1, 1, 0], rotate: 0 }}
                transition={{ duration: 1.1, ease: EASE_OUT }}
              >
                <rect x="100" y="74" width="60" height="40" rx="3" className="mb-card" />
                <path d="M100 76 L130 98 L160 76" className="mb-letter-v" />
              </motion.g>
            )}
          </AnimatePresence>
        </svg>
      </motion.button>
      <p className="mono mailbox-caption">
        {mail > 0 ? `${mail} new postcard${mail > 1 ? 's' : ''} today` : 'Tap the box to write'}
      </p>
    </div>
  )
}
