import { createHash, timingSafeEqual } from 'node:crypto'
import { HttpError } from './http.js'

const digest = value => createHash('sha256').update(String(value)).digest()

/**
 * Require the moderator token (env POSTOFFICE_ADMIN_TOKEN) as a Bearer token.
 * Uses a constant-time comparison so the token can't be guessed by timing.
 */
export function requireAdmin(request) {
  const expected = process.env.POSTOFFICE_ADMIN_TOKEN
  if (!expected) throw new HttpError(503, 'Moderation is not configured.')
  const given = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '')
  if (!given || !timingSafeEqual(digest(given), digest(expected))) {
    throw new HttpError(401, 'That key doesn’t open this mailbox.')
  }
}
