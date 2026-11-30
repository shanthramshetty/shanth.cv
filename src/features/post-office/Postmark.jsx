import { useId } from 'react'
import { shortDate } from '../../utils/format'

/** Circular postmark with curved text and today's date. */
export default function Postmark({ text = 'Received' }) {
  const arcId = useId()
  return (
    <svg className="po-postmark" viewBox="0 0 120 120" aria-hidden="true">
      <defs><path id={arcId} d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
      <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="60" cy="60" r="36" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text fontFamily="Space Mono, monospace" fontSize="10" fill="currentColor" letterSpacing="2">
        <textPath href={`#${arcId}`}>{`${text.toUpperCase()} · POST OFFICE · `}</textPath>
      </text>
      <text x="60" y="64" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="11" fill="currentColor">
        {shortDate()}
      </text>
    </svg>
  )
}
