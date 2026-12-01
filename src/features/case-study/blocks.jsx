import Reveal from '../../components/common/Reveal'
import { pad2 } from '../../utils/format'
import { Heading, Prose, Figure, Phone, Deck } from './BlockParts'

/*
 * Content blocks for case-study sections. Each block maps a section object
 * ({ type, label, heading, body, ... }) from content/projects.js to:
 *   body — rendered in the right-hand column
 *   wide — optional, spans the full section width
 * Add a new block type by adding a key here; no other file needs to change.
 */

export const BLOCKS = {
  text: ({ s }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
  }),

  stats: ({ s, accentText }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <dl className="cs2-stats">
        {s.items.map((it, i) => (
          <Reveal key={it.label} delay={i * 0.06} className="cs2-stat">
            <dt style={{ color: accentText }}>{it.value}</dt>
            <dd>
              {it.label}
              {it.source && <span className="cs2-mono cs2-source">{it.source}</span>}
            </dd>
          </Reveal>
        ))}
      </dl>
    ),
  }),

  quote: ({ s, accent }) => ({
    body: (
      <>
        {s.body && <p className="cs2-lead">{s.body}</p>}
        <blockquote className="cs2-quote" style={{ '--q': accent }}>
          <p>{s.quote}</p>
          {s.cite && <footer className="cs2-mono">{s.cite}</footer>}
        </blockquote>
      </>
    ),
  }),

  pairs: ({ s }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <ol className="cs2-rows">
        <li className="cs2-row cs2-row-head cs2-mono" aria-hidden="true">
          <span /><span>Problem</span><span>Response</span>
        </li>
        {s.items.map((it, i) => (
          <Reveal as="li" key={it.feature} className="cs2-row" delay={i * 0.04}>
            <span className="cs2-mono cs2-idx">{pad2(i + 1)}</span>
            <span className="cs2-row-problem">{it.problem}</span>
            <span>
              <strong className="cs2-row-title">{it.feature}</strong>
              <span className="cs2-row-detail">{it.detail}</span>
            </span>
          </Reveal>
        ))}
      </ol>
    ),
  }),

  notes: ({ s }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <ol className="cs2-notes">
        {s.notes.map((n, i) => (
          <Reveal as="li" key={n.title} delay={(i % 2) * 0.05}>
            <span className="cs2-mono cs2-idx">{pad2(i + 1)}</span>
            <div>
              <p className="cs2-note-title">{n.title}</p>
              <p className="cs2-note-body">{n.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    ),
  }),

  tree: ({ s }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <div className="cs2-table" role="table" aria-label={s.label}>
        <div className="cs2-trow cs2-thead cs2-mono" role="row">
          <span role="columnheader" aria-hidden="true" />
          {s.columns.map(c => <span key={c.title} role="columnheader">{c.title}</span>)}
        </div>
        {s.rows.map((row, i) => (
          <Reveal key={row[0]} className="cs2-trow" delay={i * 0.04}>
            <span className="cs2-mono cs2-idx" aria-hidden="true">{pad2(i + 1)}</span>
            {row.map((cell, ci) => (
              <span key={ci} role="cell" className={`cs2-tcell cs2-tcell-${ci}`}>
                <span className="cs2-mono cs2-tlabel" aria-hidden="true">{s.columns[ci].title}</span>
                {cell}
              </span>
            ))}
          </Reveal>
        ))}
      </div>
    ),
  }),

  process: ({ s, accent }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <ol className="cs2-process" style={{ '--steps': s.steps.length, '--dot': accent }}>
        {s.steps.map((st, i) => (
          <Reveal as="li" key={st.title} delay={i * 0.07}>
            <span className="cs2-mono cs2-idx">{pad2(i + 1)}</span>
            <p className="cs2-process-title">{st.title}</p>
            <ul>{st.items.map(it => <li key={it}>{it}</li>)}</ul>
          </Reveal>
        ))}
      </ol>
    ),
  }),

  columns: ({ s, accentText }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <div className="cs2-cols">
        {s.columns.map((col, ci) => (
          <div key={col.title}>
            <p className="cs2-mono cs2-col-title" style={ci === 0 ? { color: accentText } : undefined}>{col.title}</p>
            <ul>
              {col.items.map(it => (
                <li key={it.title}>
                  <p className="cs2-note-title">{it.title}</p>
                  <p className="cs2-note-body">{it.body}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    ),
  }),

  gallery: ({ s, onOpen, fig }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <div className={`cs2-figs ${s.columns === 2 ? 'cs2-figs-2' : ''}`}>
        {s.images.map(img => <Reveal key={img.src}><Figure img={img} index={fig()} onOpen={onOpen} /></Reveal>)}
      </div>
    ),
  }),

  deck: ({ s, onOpen }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: <Reveal><Deck slides={s.slides} onOpen={onOpen} label={s.label} /></Reveal>,
  }),

  flow: ({ s, accent, onOpen }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <div className="cs2-band" style={{ '--band': accent }}>
        <ol className="cs2-flow" style={{ '--n': s.steps.length }}>
          {s.steps.map((st, i) => (
            <li key={st.title}>
              <Phone img={st} onOpen={onOpen} />
              <p className="cs2-mono cs2-idx">{pad2(i + 1)}</p>
              <p className="cs2-flow-title">{st.title}</p>
              {st.caption && <p className="cs2-flow-caption">{st.caption}</p>}
            </li>
          ))}
        </ol>
      </div>
    ),
  }),

  screens: ({ s, onOpen }) => ({
    body: <><Heading>{s.heading}</Heading><Prose body={s.body} /></>,
    wide: (
      <ul className="cs2-screens">
        {s.screens.map((img, i) => (
          <Reveal as="li" key={img.src} delay={(i % 6) * 0.05}>
            <Phone img={img} onOpen={onOpen} />
            {img.caption && <p className="cs2-mono cs2-screen-cap">{img.caption}</p>}
          </Reveal>
        ))}
      </ul>
    ),
  }),
}
