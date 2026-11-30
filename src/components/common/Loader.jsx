import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import DecryptedText from './DecryptedText'
import avatar from '../../assets/images/profile-hero.webp'

/*
 * Intro: the character avatar with a decoding line of text, then a
 * signal-coloured curtain wipes up to reveal the site.
 */

const LINE = 'creative design is an art'
const EASE = [0.76, 0, 0.24, 1]

export default function Loader({ onStart, onDone }) {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState('intro') // intro → wipe → gone
  const onStartRef = useRef(onStart)
  useEffect(() => { onStartRef.current = onStart }, [onStart])

  /* Safety net: never hold the page for more than 6s */
  useEffect(() => {
    const hard = setTimeout(() => setPhase(p => (p === 'intro' ? 'wipe' : p)), reduce ? 600 : 6000)
    return () => clearTimeout(hard)
  }, [reduce])

  useEffect(() => {
    if (phase !== 'wipe') return
    const t1 = setTimeout(() => onStartRef.current?.(), reduce ? 0 : 450)
    const t2 = setTimeout(() => setPhase('gone'), reduce ? 50 : 1100)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [phase, reduce])

  const handleDone = () => setTimeout(() => setPhase(p => (p === 'intro' ? 'wipe' : p)), 700)

  return (
    <AnimatePresence onExitComplete={onDone}>
      {phase !== 'gone' && (
        <motion.div
          key="loader"
          className="loader"
          initial={{ backgroundColor: 'rgba(10,10,11,1)' }}
          /* once the curtain fully covers the screen, drop the black so the site shows through behind it */
          animate={{ backgroundColor: phase === 'wipe' ? 'rgba(10,10,11,0)' : 'rgba(10,10,11,1)' }}
          exit={{ opacity: 0 }}
          transition={{ backgroundColor: { duration: 0, delay: phase === 'wipe' && !reduce ? 0.5 : 0 }, opacity: { duration: 0.3 } }}
          role="status"
          aria-label={LINE}
        >
          <motion.div
            className="loader-inner"
            animate={phase === 'wipe' ? { opacity: 0, y: -30 } : { opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.img
              src={avatar} alt="" className="loader-avatar"
              initial={reduce ? false : { scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="loader-line">
              <span className="mono loader-mark">(</span>
              <DecryptedText
                text={LINE}
                speed={45}
                sequential
                revealDirection="start"
                animateOn="view"
                onComplete={handleDone}
                parentClassName="loader-quote"
                className="loader-quote-revealed"
                encryptedClassName="loader-quote-encrypted"
              />
              <span className="mono loader-mark">)</span>
            </div>
          </motion.div>

          <motion.div
            className="loader-curtain"
            initial={{ y: '100%' }}
            animate={phase === 'wipe' ? { y: ['100%', '0%', '-100%'] } : { y: '100%' }}
            transition={{ duration: reduce ? 0 : 1.1, ease: EASE, times: [0, 0.45, 1] }}
            aria-hidden="true"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
