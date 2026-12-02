import { motion, useTransform } from 'framer-motion'
import InViewVideo from '../../components/common/InViewVideo'

const CARD = 0.62 // card size while browsing, relative to the full panel
const THUMB = 0.15 // size of the previous/next peeks at the top and bottom
const PEEK_Y = 43 // % offset of the peeks from the centre
const OUT_Y = 72 // % offset once a slide has left past an edge

/** Three tilted, overlapping cards of the project's own designs. */
function SlideStack({ cards, title }) {
  return (
    <div className="slide-stack" role="img" aria-label={`${title}: selected designs`}>
      {cards.slice(0, 3).map((c, k) => (
        <div key={k} className={`stack-card stack-card-${k + 1}`}>
          <img src={c.src} alt="" decoding="async" style={{ objectPosition: c.position || '50% 0%' }} />
        </div>
      ))}
    </div>
  )
}

function SlideMedia({ project }) {
  const hero = project.hero || {}
  if (hero.video) return <InViewVideo src={hero.video} className="slide-media-el" />
  if (hero.image) {
    return <img src={hero.image} alt="" className="slide-media-el" decoding="async" style={{ objectPosition: hero.position || '50% 50%' }} />
  }
  const Mockup = project.mockup
  return <Mockup />
}

const lerp = (a, b, t) => a + (b - a) * t

/**
 * One project in the work carousel, positioned continuously from `pos` (the
 * smoothed, fractional carousel position) and `open` (0 = card, 1 = full
 * panel). At distance 0 it is the card/full panel, at ±1 a small peek above
 * or below, and beyond that it slides out past the edge and fades, so the
 * loop wraps invisibly.
 */
export default function ProjectSlide({ project, i, n, pos, open, current, onSelect }) {
  const dist = useTransform(pos, p => {
    const d = (((i - p) % n) + n) % n
    return d > n / 2 ? d - n : d
  })
  const scale = useTransform([dist, open], ([d, o]) => {
    const a = Math.min(1, Math.abs(d))
    return lerp(lerp(CARD, 1, o), THUMB, a)
  })
  const y = useTransform(dist, d => {
    const a = Math.abs(d)
    const off = a <= 1 ? a * PEEK_Y : PEEK_Y + (a - 1) * (OUT_Y - PEEK_Y)
    return `${Math.sign(d) * off}%`
  })
  const opacity = useTransform(dist, d => 1 - Math.min(1, Math.max(0, Math.abs(d) - 1)))
  const zIndex = useTransform(dist, d => Math.round(10 - Math.abs(d) * 3))

  return (
    <motion.div
      className={`wslide${current ? ' is-current' : ''}`}
      style={{ scale, y, opacity, zIndex }}
      onClick={onSelect}
      aria-hidden={!current}
    >
      <div className="wslide-bg" style={{ background: project.showcase?.background }} />
      <div className="wslide-stage">
        {project.hero?.stack
          ? <SlideStack cards={project.hero.stack} title={project.title} />
          : <div className="slide-frame"><SlideMedia project={project} /></div>}
      </div>
    </motion.div>
  )
}
