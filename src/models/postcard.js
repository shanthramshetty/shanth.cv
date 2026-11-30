/**
 * Postcard model — the single source of truth for postcard shape and rules.
 * Imported by the browser (form limits, stamps, papers) AND by the API
 * (server-side validation), so the two can never drift apart.
 *
 * Kept framework-free: no React, no Node APIs.
 */

export const POSTCARD_LIMITS = Object.freeze({ message: 280, name: 40, place: 40, contact: 80 })

export const STAMP_IDS = Object.freeze(['spark', 'wave', 'sun', 'leaf'])
export const PAPER_IDS = Object.freeze(['cream', 'blush', 'sky', 'mint'])

/** Minimum time a human takes to write a card; faster submissions are bots. */
export const MIN_COMPOSE_MS = 3000

export const POSTCARD_STATUS = Object.freeze({ pending: 'pending', approved: 'approved' })

// Remove control characters except newline (code 10).
const stripControl = text => Array.from(text)
  .filter(ch => { const c = ch.charCodeAt(0); return c === 10 || (c >= 32 && c !== 127) })
  .join('')

// Strip control characters, collapse runs of blank lines, trim and cap length.
const clean = (value, max) => stripControl(String(value ?? ''))
  .replace(/\n{3,}/g, '\n\n')
  .trim()
  .slice(0, max)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Validate and normalise raw input into a postcard draft.
 * @returns {{ ok: true, value: object } | { ok: false, error: string }}
 */
export function validatePostcard(input) {
  if (!input || typeof input !== 'object') return { ok: false, error: 'Invalid postcard.' }

  const message = clean(input.message, POSTCARD_LIMITS.message)
  if (message.length < 2) return { ok: false, error: 'Write something on your postcard first.' }

  const contact = clean(input.contact, POSTCARD_LIMITS.contact)
  if (contact && !EMAIL_RE.test(contact)) return { ok: false, error: 'That reply email doesn’t look right.' }

  return {
    ok: true,
    value: {
      message,
      name: clean(input.name, POSTCARD_LIMITS.name),
      place: clean(input.place, POSTCARD_LIMITS.place),
      contact,
      stamp: STAMP_IDS.includes(input.stamp) ? input.stamp : STAMP_IDS[0],
      paper: PAPER_IDS.includes(input.paper) ? input.paper : PAPER_IDS[0],
    },
  }
}

/** The public view of a postcard: never exposes the private reply address. */
export const toPublicPostcard = ({ id, message, name, place, stamp, paper, createdAt }) =>
  ({ id, message, name, place, stamp, paper, createdAt })
