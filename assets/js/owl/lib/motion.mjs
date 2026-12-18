/**
 * Live view of the "reduce motion" preference.
 *
 * @param {{matchMedia: (query: string) => MediaQueryList}} win
 * @returns {{matches: () => boolean, onChange: (cb: (matches: boolean) => void) => () => void}}
 */
export function prefersReducedMotion(win) {
  const query = win.matchMedia('(prefers-reduced-motion: reduce)');
  return {
    matches: () => query.matches,
    onChange(cb) {
      const handler = (event) => cb(event.matches);
      query.addEventListener('change', handler);
      return () => query.removeEventListener('change', handler);
    },
  };
}
