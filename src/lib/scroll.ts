/** Scroll al inicio respetando prefers-reduced-motion. */
export function scrollToTop(): void {
  if (typeof window === 'undefined') return;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
}
