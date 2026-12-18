/**
 * Live view of the "reduce motion" preference.
 *
 * @param {{matchMedia: (query: string) => MediaQueryList, location?: {search: string}}} win
 * @returns {{matches: () => boolean, onChange: (cb: (matches: boolean) => void) => () => void}}
 */
export function prefersReducedMotion(win) {
  const query = win.matchMedia('(prefers-reduced-motion: reduce)');
  // "?motion=reduce" lets a person (or a test) see the reduced page without changing system settings.
  const forced = new URLSearchParams(win.location?.search ?? '').get('motion') === 'reduce';
  return {
    matches: () => forced || query.matches,
    onChange(cb) {
      const handler = (event) => cb(event.matches);
      query.addEventListener('change', handler);
      return () => query.removeEventListener('change', handler);
    },
  };
}
