import { EMAIL } from '../config/site'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
]

/** Floating navigation pills. "SS" opens the Post Office. */
export default function TopNav({ page, onNavigate }) {
  return (
    <header className="topnav mono">
      <nav aria-label="Main">
        <button
          className={page === 'post' ? 'topnav-home is-active' : 'topnav-home'}
          onClick={() => onNavigate('post')}
          aria-current={page === 'post' ? 'page' : undefined}
          title="The Post Office"
        >
          SS<span className="sr-only">: open the Post Office</span>
        </button>
        {LINKS.map(l => (
          <button
            key={l.id}
            onClick={() => onNavigate(l.id)}
            aria-current={page === l.id ? 'page' : undefined}
            className={page === l.id ? 'is-active' : undefined}
          >
            {l.label}
          </button>
        ))}
      </nav>
      <a href={`mailto:${EMAIL}`} className="topnav-mail">
        <span className="topnav-mail-full">{EMAIL}</span>
        <span className="topnav-mail-short">Email</span> ↗
      </a>
    </header>
  )
}
