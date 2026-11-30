/**
 * HTTP helpers shared by every API route: JSON responses, safe body parsing
 * and one consistent error shape ({ error: string }).
 */

export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers },
  })

/** Parse a JSON body, rejecting anything larger than `maxBytes`. */
export async function readJson(request, maxBytes = 4096) {
  const text = await request.text()
  if (text.length > maxBytes) throw new HttpError(413, 'That postcard is too heavy to post.')
  try {
    return JSON.parse(text || '{}')
  } catch {
    throw new HttpError(400, 'Invalid request body.')
  }
}

/**
 * Wrap a route handler so thrown HttpErrors become JSON responses and any
 * unexpected error is logged server-side but never leaked to the client.
 */
export const handle = fn => async request => {
  try {
    return await fn(request)
  } catch (err) {
    if (err instanceof HttpError) return json({ error: err.message }, err.status)
    console.error('[api]', err)
    return json({ error: 'Something went wrong at the post office. Please try again later.' }, 500)
  }
}
