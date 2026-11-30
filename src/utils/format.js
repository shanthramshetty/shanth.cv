/** Small, dependency-free formatting helpers. */

export const pad2 = n => String(n).padStart(2, '0')

/** Hours, minutes and seconds for `date` in the given IANA time zone. */
export function timeParts(date, timeZone) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  }).formatToParts(date)
  const get = type => parts.find(p => p.type === type)?.value ?? '00'
  return { h: get('hour'), m: get('minute'), s: Number(get('second')) }
}

/** "01 Dec" style short date used on postmarks. */
export const shortDate = (date = new Date()) =>
  date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }).toUpperCase()
