/** The visitor's "reduce motion" setting. Ignored on localhost so animations can be checked. */
export function prefersReducedMotion() {
  return !import.meta.env.DEV && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
