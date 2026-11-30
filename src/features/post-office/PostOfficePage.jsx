import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE_OUT, revealProps } from '../../config/motion'
import { pad2 } from '../../utils/format'
import PostcardWriter from './PostcardWriter'
import PostcardWall from './PostcardWall'
import IdeasShelf from './IdeasShelf'
import SocialStamps from './SocialStamps'

function Section({ index, label, note, children }) {
  const reduce = useReducedMotion()
  return (
    <motion.section className="po-section" {...revealProps(reduce)}>
      <p className="mono po-section-label"><span>({pad2(index)})</span> {label}</p>
      {note && <p className="po-note">{note}</p>}
      {children}
    </motion.section>
  )
}

/** The Post Office: a playful corner behind the "SS" mark. */
export default function PostOfficePage({ onOpenProject }) {
  const [sent, setSent] = useState(0)
  return (
    <div className="po">
      <header className="po-hero">
        <p className="mono po-kicker">Est. 2026 · Bengaluru · Open daily</p>
        <motion.h1 className="po-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE_OUT }}>
          The Post<br />Office.
        </motion.h1>
        <p className="po-intro">
          A small corner for things that don’t fit in a case study. Send me an idea you want to see built,
          a question, or just a hello. I read every postcard, and the best ideas might become my next experiment.
        </p>
      </header>

      <Section index={1} label="Write a postcard">
        <PostcardWriter onSent={() => setSent(n => n + 1)} />
      </Section>
      <Section index={2} label="The wall" note="Postcards from visitors, pinned after a quick read. Drag them around.">
        <PostcardWall refreshKey={sent} />
      </Section>
      <Section index={3} label="Ideas playground" note="Self-initiated concepts I’m exploring. Got a twist on one? Send a postcard.">
        <IdeasShelf onOpenProject={onOpenProject} />
      </Section>
      <Section index={4} label="Stamps">
        <SocialStamps />
      </Section>
    </div>
  )
}
