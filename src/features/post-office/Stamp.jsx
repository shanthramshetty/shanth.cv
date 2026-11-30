import { stampById } from './postOffice.constants'

/** A perforated postage stamp with a simple line glyph. */
export default function Stamp({ stamp, size = 64 }) {
  const s = stampById(stamp)
  return (
    <span className="po-stamp" style={{ width: size, height: size * 1.2, background: s.bg }} aria-hidden="true">
      <svg viewBox="0 0 64 64" width={size * 0.62} height={size * 0.62}>
        <path d={s.glyph} fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}
