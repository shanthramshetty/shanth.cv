import { pad2 } from '../../utils/format'

/** Case-study art: big project index, title and meta. */
export default function ProjectMark({ project, total }) {
  return (
    <div className="pmark">
      <p className="mono">Case study</p>
      <p className="pmark-num">{project.number}<span>/{pad2(total)}</span></p>
      <p className="pmark-title">{project.title}</p>
      <p className="mono pmark-cat">{project.category} · {project.year}</p>
      {project.status && <p className="status-pill mono"><span className="status-pill-dot" aria-hidden="true" />{project.status}</p>}
    </div>
  )
}
