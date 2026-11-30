/**
 * Lightweight per-visitor rate limit stored in the same private Blob store.
 * Visitors are identified by a salted SHA-256 hash of their IP, so no raw IP
 * address is ever stored.
 */
import { createHash } from 'node:crypto'
import { put, list } from '@vercel/blob'

const WINDOW_MS = 60 * 60 * 1000 // 1 hour
const MAX_PER_WINDOW = 3

function visitorKey(request) {
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
  const salt = process.env.POSTOFFICE_ADMIN_TOKEN || 'post-office'
  return createHash('sha256').update(`${salt}:${ip}`).digest('hex').slice(0, 32)
}

/** Returns true if this visitor may post now, and records the attempt. */
export async function allowPost(request) {
  const bucket = Math.floor(Date.now() / WINDOW_MS)
  const prefix = `ratelimit/${bucket}/${visitorKey(request)}/`
  const { blobs } = await list({ prefix, limit: MAX_PER_WINDOW + 1 })
  if (blobs.length >= MAX_PER_WINDOW) return false
  await put(`${prefix}${Date.now()}`, '1', { access: 'private', addRandomSuffix: true, contentType: 'text/plain' })
  return true
}
