import { useCallback, useEffect, useState } from 'react'
import { fetchInbox, moderatePostcard } from '../../services/postcardsApi'
import { paperById } from './postOffice.constants'
import Stamp from './Stamp'

const KEY = 'postoffice:key'
const readKey = () => { try { return sessionStorage.getItem(KEY) || '' } catch { return '' } }
const saveKey = v => { try { sessionStorage.setItem(KEY, v) } catch { /* storage unavailable */ } }

/**
 * Private moderation inbox at #/post-office/inbox.
 * The moderator key is kept in this tab's sessionStorage only.
 */
export default function InboxPage({ onExit }) {
  const [key, setKey] = useState(readKey)
  const [draftKey, setDraftKey] = useState('')
  const [tab, setTab] = useState('pending')
  const [cards, setCards] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(null)

  const load = useCallback(async () => {
    if (!key) return
    setError(''); setCards(null)
    try { setCards(await fetchInbox(key, tab)) } catch (err) { setError(err.message); setCards([]) }
  }, [key, tab])

  useEffect(() => { load() }, [load])

  const act = async (action, id) => {
    setBusy(id)
    try { await moderatePostcard(key, action, id); setCards(cs => cs.filter(c => c.id !== id)) }
    catch (err) { setError(err.message) }
    finally { setBusy(null) }
  }

  if (!key) {
    return (
      <div className="po po-inbox">
        <p className="mono po-kicker">Staff only</p>
        <h1 className="po-title">Inbox.</h1>
        <form className="po-key" onSubmit={e => { e.preventDefault(); saveKey(draftKey); setKey(draftKey) }}>
          <label className="po-line">
            <span className="mono">Moderator key</span>
            <input type="password" value={draftKey} onChange={e => setDraftKey(e.target.value)} autoComplete="current-password" />
          </label>
          <button className="po-btn mono" type="submit"><span className="po-btn-sq" aria-hidden="true" />Open</button>
        </form>
        <button className="po-btn po-btn-ghost mono" onClick={onExit}>Back to the Post Office</button>
      </div>
    )
  }

  return (
    <div className="po po-inbox">
      <p className="mono po-kicker">Staff only</p>
      <h1 className="po-title">Inbox.</h1>
      <div className="po-tabs mono" role="tablist">
        {['pending', 'approved'].map(t => (
          <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'is-on' : undefined} onClick={() => setTab(t)}>{t}</button>
        ))}
        <button onClick={() => { saveKey(''); setKey('') }}>Lock</button>
        <button onClick={onExit}>Exit</button>
      </div>
      {error && <p className="po-error" role="alert">{error}</p>}
      {cards === null ? <p className="mono po-empty">Opening the mailbag…</p>
        : !cards.length ? <p className="po-empty">Nothing here.</p>
        : (
          <ul className="po-inbox-list">
            {cards.map(c => (
              <li key={c.id} className="po-card po-inbox-card" style={{ background: paperById(c.paper).bg, color: paperById(c.paper).ink }}>
                <div className="po-card-wall-top">
                  <span className="mono po-from">
                    {c.name || 'Anonymous'}{c.place ? ` · ${c.place}` : ''} · {new Date(c.createdAt).toLocaleString()}
                    {c.contact && <><br />Reply: {c.contact}</>}
                  </span>
                  <Stamp stamp={c.stamp} size={34} />
                </div>
                <p className="po-wall-msg">{c.message}</p>
                <div className="po-inbox-actions">
                  {tab === 'pending' ? (
                    <>
                      <button className="po-btn mono" disabled={busy === c.id} onClick={() => act('approve', c.id)}>Pin to wall</button>
                      <button className="po-btn po-btn-ghost mono" disabled={busy === c.id} onClick={() => act('reject', c.id)}>Reject</button>
                    </>
                  ) : (
                    <button className="po-btn po-btn-ghost mono" disabled={busy === c.id} onClick={() => act('remove', c.id)}>Take down</button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
    </div>
  )
}
