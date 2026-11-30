/**
 * Postcard repository backed by a private Vercel Blob store.
 *
 * Layout (one JSON file per postcard):
 *   postcards/pending/<id>.json   awaiting moderation
 *   postcards/approved/<id>.json  shown on the public wall
 *
 * Requires BLOB_READ_WRITE_TOKEN (set automatically when the store is
 * connected to the Vercel project).
 */
import { randomUUID } from 'node:crypto'
import { put, list, get, del } from '@vercel/blob'
import { POSTCARD_STATUS } from '../../src/models/postcard.js'
import { HttpError } from './http.js'

const ROOT = 'postcards'
const ID_RE = /^[a-f0-9-]{36}$/
const pathFor = (status, id) => `${ROOT}/${status}/${id}.json`

function assertStatus(status) {
  if (!Object.values(POSTCARD_STATUS).includes(status)) throw new HttpError(400, 'Unknown mailbox.')
}
function assertId(id) {
  if (!ID_RE.test(String(id))) throw new HttpError(400, 'Unknown postcard.')
}

async function write(status, card) {
  await put(pathFor(status, card.id), JSON.stringify(card), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: true,
  })
}

async function read(status, id) {
  const result = await get(pathFor(status, id), { access: 'private', useCache: false })
  if (!result || result.statusCode !== 200) return null
  return new Response(result.stream).json()
}

/** Store a new, already-validated postcard in the pending inbox. */
export async function createPending(draft) {
  const card = { ...draft, id: randomUUID(), createdAt: new Date().toISOString() }
  await write(POSTCARD_STATUS.pending, card)
  return card
}

/** All postcards in a status, newest first (capped at `limit`). */
export async function listByStatus(status, limit = 60) {
  assertStatus(status)
  const { blobs } = await list({ prefix: `${ROOT}/${status}/`, limit: 1000 })
  const newest = blobs
    .sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt))
    .slice(0, limit)
  const cards = await Promise.all(newest.map(b => {
    const id = b.pathname.split('/').pop().replace(/\.json$/, '')
    return read(status, id).catch(() => null)
  }))
  return cards.filter(Boolean)
}

/** Move a pending postcard onto the public wall. */
export async function approve(id) {
  assertId(id)
  const card = await read(POSTCARD_STATUS.pending, id)
  if (!card) throw new HttpError(404, 'That postcard is no longer in the inbox.')
  await write(POSTCARD_STATUS.approved, { ...card, approvedAt: new Date().toISOString() })
  await del(pathFor(POSTCARD_STATUS.pending, id))
}

/** Delete a postcard from a mailbox ('pending' to reject, 'approved' to take down). */
export async function remove(status, id) {
  assertStatus(status)
  assertId(id)
  await del(pathFor(status, id))
}
