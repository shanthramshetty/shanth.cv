/**
 * /api/postcards/moderate  (requires `Authorization: Bearer <POSTOFFICE_ADMIN_TOKEN>`)
 *   GET  ?status=pending|approved → full postcards, including private reply address
 *   POST { action: 'approve' | 'reject' | 'remove', id }
 */
import { handle, json, readJson, HttpError } from '../_lib/http.js'
import { requireAdmin } from '../_lib/auth.js'
import { approve, listByStatus, remove } from '../_lib/postcardStore.js'
import { POSTCARD_STATUS } from '../../src/models/postcard.js'

export const GET = handle(async request => {
  requireAdmin(request)
  const status = new URL(request.url).searchParams.get('status') || POSTCARD_STATUS.pending
  return json({ postcards: await listByStatus(status, 200) })
})

const ACTIONS = {
  approve: id => approve(id),
  reject: id => remove(POSTCARD_STATUS.pending, id),
  remove: id => remove(POSTCARD_STATUS.approved, id),
}

export const POST = handle(async request => {
  requireAdmin(request)
  const { action, id } = await readJson(request, 512)
  const run = ACTIONS[action]
  if (!run) throw new HttpError(400, 'Unknown action.')
  await run(id)
  return json({ ok: true })
})
