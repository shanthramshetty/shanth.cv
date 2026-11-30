/**
 * Browser client for the postcards API (/api/postcards).
 * Every call resolves to data or throws an Error with a user-friendly message.
 */

const BASE = '/api/postcards'

async function request(path, { method = 'GET', body, token } = {}) {
  let res
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers: {
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('You seem to be offline. Please try again.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'The post office is closed right now. Please try again later.')
  return data
}

/** Approved postcards for the public wall. */
export const fetchWall = () => request('').then(d => d.postcards ?? [])

/** Send a new postcard; it lands in the moderation inbox. */
export const sendPostcard = draft => request('', { method: 'POST', body: draft })

/** Admin: postcards in a given status ('pending' | 'approved'). */
export const fetchInbox = (token, status = 'pending') =>
  request(`/moderate?status=${encodeURIComponent(status)}`, { token }).then(d => d.postcards ?? [])

/** Admin: 'approve' | 'reject' | 'remove' a postcard by id. */
export const moderatePostcard = (token, action, id) =>
  request('/moderate', { method: 'POST', body: { action, id }, token })
