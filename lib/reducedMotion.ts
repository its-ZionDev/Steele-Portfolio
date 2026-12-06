/** True when the visitor asked their system for reduced motion. Call it only in the browser, inside an effect or an event handler. */
export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
