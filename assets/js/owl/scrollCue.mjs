/** Scroll distance (px) after which the hint has done its job. */
export const CUE_HIDE_AFTER = 40;

/**
 * Whether the scroll hint should show for a page scrolled this far down.
 *
 * @param {number} scrollY
 * @returns {boolean}
 */
export function cueVisible(scrollY) {
  return scrollY <= CUE_HIDE_AFTER;
}

/**
 * Shows the hero's scroll hint only while the page is at the top.
 *
 * @param {Document} root
 * @returns {{setReduced(r: boolean): void}}
 */
export function setupScrollCue(root) {
  const cue = root.querySelector('[data-scroll-cue]');
  if (!cue) return { setReduced() {} };
  const update = () => cue.classList.toggle('is-away', !cueVisible(window.scrollY));
  window.addEventListener('scroll', update, { passive: true });
  update();
  return { setReduced() {} };
}
