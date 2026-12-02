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

/**
 * How the Work carousel answers the wheel / trackpad.
 *  'glide' — cards follow your fingers, then glide to a project the moment
 *            you let go (trackpad inertia is detected and skipped). Default.
 *  'snap'  — one flick or wheel notch = exactly one project, page-flip style.
 *  'free'  — cards ride the full trackpad inertia, then settle on a project.
 */
export const WORK_SCROLL_MODE = 'glide'
