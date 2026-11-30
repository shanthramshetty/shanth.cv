import { useEffect, useId, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { POSTCARD_LIMITS } from '../../models/postcard'
import { sendPostcard } from '../../services/postcardsApi'
import { EASE_OUT } from '../../config/motion'
import { STAMPS, PAPERS, POSTCARD_EVENTS, paperById } from './postOffice.constants'
import Stamp from './Stamp'
import Postmark from './Postmark'

const EMPTY = { message: '', name: '', place: '', contact: '', stamp: 'spark', paper: 'cream', website: '' }

/** Postcard composer. Posts to the API and plays a "drop in the box" animation. */
export default function PostcardWriter({ onSent }) {
  const reduce = useReducedMotion()
  const uid = useId()
  const messageRef = useRef(null)
  const startedAt = useRef(0)
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')
  const paper = paperById(form.paper)
  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }))

  // When composing started (used by the server as a bot check).
  useEffect(() => { startedAt.current = Date.now() }, [])

  // Clicking the mailbox in the left panel focuses the note.
  useEffect(() => {
    const focus = () => {
      messageRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
      setTimeout(() => messageRef.current?.focus({ preventScroll: true }), reduce ? 0 : 450)
    }
    window.addEventListener(POSTCARD_EVENTS.compose, focus)
    return () => window.removeEventListener(POSTCARD_EVENTS.compose, focus)
  }, [reduce])

  const submit = async e => {
    e?.preventDefault()
    if (form.message.trim().length < 2) { setError('Write something on your postcard first.'); messageRef.current?.focus(); return }
    setStatus('sending'); setError('')
    try {
      await sendPostcard({ ...form, startedAt: startedAt.current })
      setStatus('sent')
      window.dispatchEvent(new CustomEvent(POSTCARD_EVENTS.sent))
      onSent?.()
    } catch (err) {
      setStatus('error'); setError(err.message)
    }
  }

  const again = () => { setForm(f => ({ ...EMPTY, stamp: f.stamp, paper: f.paper })); startedAt.current = Date.now(); setStatus('idle') }

  if (status === 'sent') {
    return (
      <motion.div className="po-sent" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: EASE_OUT }}>
        <motion.div
          initial={reduce ? false : { rotate: -30, scale: 1.6, opacity: 0 }}
          animate={{ rotate: -8, scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 14 }}
        >
          <Postmark text="Received" />
        </motion.div>
        <p className="po-sent-title">Your postcard is in the box.</p>
        <p className="po-sent-body">I read every one. If it’s a good fit it’ll be pinned to the wall{form.contact ? ', and I’ll write back' : ''}.</p>
        <button className="po-btn po-btn-ghost mono" onClick={again}>Write another</button>
      </motion.div>
    )
  }

  return (
    <div className="po-writer">
      <AnimatePresence mode="wait">
        <motion.form
          key="card" onSubmit={submit} noValidate
          className="po-card po-card-edit"
          style={{ background: paper.bg, color: paper.ink }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, x: '-60%', y: '-30%', rotate: -14, scale: 0.4, transition: { duration: 0.7, ease: [0.7, 0, 0.84, 0] } }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <div className="po-card-left">
            <label htmlFor={`${uid}-msg`} className="mono po-field-label">Your note</label>
            <textarea
              ref={messageRef} id={`${uid}-msg`} className="po-message"
              maxLength={POSTCARD_LIMITS.message} required
              placeholder="An idea, a question, a hello…"
              value={form.message} onChange={set('message')}
              aria-describedby={`${uid}-count`}
            />
            <span id={`${uid}-count`} className="mono po-count">{form.message.length}/{POSTCARD_LIMITS.message}</span>
          </div>
          <div className="po-card-right">
            <div className="po-card-top"><Stamp stamp={form.stamp} size={58} /></div>
            <label className="po-line">
              <span className="mono">From</span>
              <input maxLength={POSTCARD_LIMITS.name} value={form.name} onChange={set('name')} placeholder="Your name" autoComplete="name" />
            </label>
            <label className="po-line">
              <span className="mono">Where</span>
              <input maxLength={POSTCARD_LIMITS.place} value={form.place} onChange={set('place')} placeholder="City, planet…" />
            </label>
            <label className="po-line">
              <span className="mono">Reply at</span>
              <input type="email" maxLength={POSTCARD_LIMITS.contact} value={form.contact} onChange={set('contact')} placeholder="Email (optional, kept private)" autoComplete="email" />
            </label>
            {/* Honeypot: hidden from people, tempting to bots. */}
            <label className="po-hp" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label>
          </div>
        </motion.form>
      </AnimatePresence>

      <div className="po-controls">
        <fieldset className="po-pick">
          <legend className="mono">Stamp</legend>
          {STAMPS.map(s => (
            <label key={s.id} className={form.stamp === s.id ? 'is-on' : undefined} title={s.label}>
              <input type="radio" name={`${uid}-stamp`} value={s.id} checked={form.stamp === s.id} onChange={set('stamp')} />
              <span className="sr-only">{s.label}</span>
              <Stamp stamp={s.id} size={28} />
            </label>
          ))}
        </fieldset>
        <fieldset className="po-pick">
          <legend className="mono">Paper</legend>
          {PAPERS.map(p => (
            <label key={p.id} className={form.paper === p.id ? 'is-on' : undefined} title={p.label}>
              <input type="radio" name={`${uid}-paper`} value={p.id} checked={form.paper === p.id} onChange={set('paper')} />
              <span className="sr-only">{p.label}</span>
              <span className="po-swatch" style={{ background: p.bg }} aria-hidden="true" />
            </label>
          ))}
        </fieldset>
        <button className="po-btn mono" onClick={submit} disabled={status === 'sending'} type="button">
          <span className="po-btn-sq" aria-hidden="true" />
          {status === 'sending' ? 'Posting…' : 'Drop it in the box'}
        </button>
        {error && <p className="po-error" role="alert">{error}</p>}
      </div>
    </div>
  )
}
