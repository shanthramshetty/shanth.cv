import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { fetchWall } from '../../services/postcardsApi'
import { EASE_OUT } from '../../config/motion'
import { paperById } from './postOffice.constants'
import Stamp from './Stamp'

/** Approved postcards, pinned at slight angles and draggable. */
export default function PostcardWall({ refreshKey }) {
  const reduce = useReducedMotion()
  const boardRef = useRef(null)
  const [cards, setCards] = useState(null) // null while loading

  useEffect(() => {
    let alive = true
    fetchWall()
      .then(list => { if (alive) setCards(list) })
      .catch(() => { if (alive) setCards([]) })
    return () => { alive = false }
  }, [refreshKey])

  if (cards === null) return <p className="mono po-empty">Sorting the mail…</p>
  if (!cards.length) {
    return (
      <div className="po-empty-wall">
        <p className="po-empty-title">The wall is waiting for its first postcard.</p>
        <p className="po-empty-body">Notes from visitors get pinned here after a quick read. Yours could be first.</p>
      </div>
    )
  }

  return (
    <div className="po-wall" ref={boardRef}>
      {cards.map((c, i) => {
        const paper = paperById(c.paper)
        return (
          <motion.article
            key={c.id}
            className="po-card po-card-wall"
            style={{ background: paper.bg, color: paper.ink, '--tilt': `${((i * 37) % 9) - 4}deg` }}
            drag={!reduce} dragConstraints={boardRef} dragElastic={0.2} dragMomentum={false}
            whileDrag={{ scale: 1.05, rotate: 0, zIndex: 5 }}
            initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: (i % 6) * 0.05, ease: EASE_OUT }}
          >
            <div className="po-card-wall-top">
              <span className="mono po-from">{c.name || 'Anonymous'}{c.place ? ` · ${c.place}` : ''}</span>
              <Stamp stamp={c.stamp} size={34} />
            </div>
            <p className="po-wall-msg">{c.message}</p>
          </motion.article>
        )
      })}
    </div>
  )
}
