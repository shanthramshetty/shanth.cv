import { EMAIL, LINKEDIN, INSTAGRAM } from '../../config/site'
import Stamp from './Stamp'

const LINKS = [
  INSTAGRAM && { label: 'Instagram', href: INSTAGRAM.url, sub: INSTAGRAM.handle, stamp: 'spark' },
  { label: 'LinkedIn', href: LINKEDIN, sub: 'Say hi professionally', stamp: 'wave' },
  { label: 'Email', href: `mailto:${EMAIL}`, sub: EMAIL, stamp: 'sun' },
].filter(Boolean)

/** Contact links presented as perforated stamps. */
export default function SocialStamps() {
  return (
    <div className="po-socials">
      {LINKS.map(s => {
        const external = !s.href.startsWith('mailto:')
        return (
          <a key={s.label} href={s.href} className="po-social" {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <Stamp stamp={s.stamp} size={52} />
            <span className="po-social-label">{s.label} <span aria-hidden="true">↗</span></span>
            <span className="mono po-social-sub">{s.sub}</span>
          </a>
        )
      })}
    </div>
  )
}
