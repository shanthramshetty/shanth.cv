import Reveal from '../../components/common/Reveal'
import { pad2 } from '../../utils/format'

/** Numbered section: sticky index + label on the left, content on the right. */
export default function Section({ index, label, children, wide }) {
  return (
    <section className="cs2-section" id={`cs-sec-${index}`} data-label={label}>
      <div className="cs2-aside">
        <span className="cs2-mono cs2-idx">({pad2(index)})</span>
        <span className="cs2-mono">{label}</span>
      </div>
      <Reveal className="cs2-body">{children}</Reveal>
      {wide && <div className="cs2-wide">{wide}</div>}
    </section>
  )
}
