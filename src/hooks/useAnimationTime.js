import { useEffect, useState } from 'react'

/**
 * Elapsed seconds, updated on animation frames at roughly `fps`.
 * Returns 0 and does no work when `active` is false (e.g. reduced motion).
 * rAF pauses automatically while the tab is hidden.
 */
export function useAnimationTime(active, fps = 30) {
  const [t, setT] = useState(0)
  useEffect(() => {
    if (!active) return
    let raf, last = 0
    const start = performance.now()
    const tick = now => {
      if (now - last >= 1000 / fps) { last = now; setT((now - start) / 1000) }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, fps])
  return t
}
