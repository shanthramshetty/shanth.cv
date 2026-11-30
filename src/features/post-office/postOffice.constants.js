/** Visual options for postcards (ids must match STAMP_IDS / PAPER_IDS in models/postcard.js). */

export const STAMPS = [
  { id: 'spark', label: 'Spark', bg: '#ff4d12', glyph: 'M32 10 L36 28 L54 32 L36 36 L32 54 L28 36 L10 32 L28 28 Z' },
  { id: 'wave', label: 'Wave', bg: '#2f6fd1', glyph: 'M8 36 C16 26 24 26 32 36 C40 46 48 46 56 36' },
  { id: 'sun', label: 'Sun', bg: '#f2b705', glyph: 'M32 20 a12 12 0 1 0 0.01 0 M32 6 v6 M32 52 v6 M6 32 h6 M52 32 h6' },
  { id: 'leaf', label: 'Leaf', bg: '#22a45d', glyph: 'M14 50 C14 26 30 12 52 12 C52 34 38 50 14 50 Z M14 50 L40 24' },
]

export const PAPERS = [
  { id: 'cream', label: 'Cream', bg: '#fbf6ea', ink: '#1b1b1b' },
  { id: 'blush', label: 'Blush', bg: '#fbe3dc', ink: '#1b1b1b' },
  { id: 'sky', label: 'Sky', bg: '#dfe9fb', ink: '#14213d' },
  { id: 'mint', label: 'Mint', bg: '#dcf2e4', ink: '#12301f' },
]

export const paperById = id => PAPERS.find(p => p.id === id) || PAPERS[0]
export const stampById = id => STAMPS.find(s => s.id === id) || STAMPS[0]

/** Window events used to connect the left-panel mailbox with the page. */
export const POSTCARD_EVENTS = Object.freeze({
  sent: 'postoffice:sent',       // a postcard was posted
  compose: 'postoffice:compose', // the mailbox was clicked: focus the writer
})
