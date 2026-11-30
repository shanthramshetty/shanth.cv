import { PROJECTS } from '../../content/projects'

/** Self-initiated concepts, plus an open slot for the visitor's idea. */
export default function IdeasShelf({ onOpenProject }) {
  const ideas = PROJECTS.filter(p => p.client === 'Personal Project')
  return (
    <div className="po-ideas">
      {ideas.map(p => (
        <button key={p.id} className="po-idea" onClick={() => onOpenProject(p.id)} style={{ background: p.showcase?.background }}>
          <span className="mono po-idea-cat">{p.category}</span>
          <span className="po-idea-title">{p.title}</span>
          <span className="po-idea-line">{p.showcase?.statement}</span>
          <span className="mono po-idea-cta"><span className="po-btn-sq" aria-hidden="true" /> Open</span>
        </button>
      ))}
      <div className="po-idea po-idea-next">
        <span className="mono po-idea-cat">Next</span>
        <span className="po-idea-title">Your idea?</span>
        <span className="po-idea-line">The next experiment could start with your postcard.</span>
      </div>
    </div>
  )
}
