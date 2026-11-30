/** Shared motion tokens so every animation feels like the same product. */
export const EASE_OUT = [0.22, 1, 0.36, 1]
export const EASE_IN_OUT = [0.76, 0, 0.24, 1]

/** Fade-and-rise used for scroll reveals. Pass `reduce` from useReducedMotion(). */
export const revealProps = (reduce, delay = 0) => reduce ? {} : {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease: EASE_OUT },
}
