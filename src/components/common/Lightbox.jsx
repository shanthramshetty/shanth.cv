import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { EASE_OUT } from '../../config/motion'

/** Full-screen image viewer. Closes on click, the Close button or Escape; restores focus. */
export default function Lightbox({ image, onClose }) {
  const closeRef = useRef(null)
  useEffect(() => {
    if (!image) return
    const prev = document.activeElement
    closeRef.current?.focus()
    const onKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); prev?.focus?.() }
  }, [image, onClose])

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          role="dialog" aria-modal="true" aria-label={image.alt}
          className="cs2-lightbox"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <button ref={closeRef} onClick={onClose} className="cs2-lightbox-close" aria-label="Close enlarged image">Close</button>
          <motion.img
            src={image.src} alt={image.alt}
            initial={{ scale: 0.97, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
