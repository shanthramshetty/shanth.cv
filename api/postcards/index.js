/**
 * /api/postcards
 *   GET  → approved postcards for the public wall (cached at the edge for 60s)
 *   POST → submit a postcard; it lands in the private moderation inbox
 */
import { handle, json, readJson, HttpError } from '../_lib/http.js'
import { allowPost } from '../_lib/rateLimit.js'
import { createPending, listByStatus } from '../_lib/postcardStore.js'
import { validatePostcard, toPublicPostcard, POSTCARD_STATUS, MIN_COMPOSE_MS } from '../../src/models/postcard.js'

export const GET = handle(async () => {
  const cards = await listByStatus(POSTCARD_STATUS.approved, 60)
  return json({ postcards: cards.map(toPublicPostcard) }, 200, {
    'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
  })
})

export const POST = handle(async request => {
  const body = await readJson(request)

  // Bot traps: a hidden "website" field humans never fill, and a minimum compose time.
  // Pretend success so bots get no signal to adapt.
  const tooFast = typeof body.startedAt === 'number' && Date.now() - body.startedAt < MIN_COMPOSE_MS
  if (body.website || tooFast) return json({ ok: true }, 201)

  const result = validatePostcard(body)
  if (!result.ok) throw new HttpError(422, result.error)

  if (!(await allowPost(request))) {
    throw new HttpError(429, 'You’ve sent a few postcards already. Please try again in an hour.')
  }

  await createPending(result.value)
  return json({ ok: true }, 201)
})
