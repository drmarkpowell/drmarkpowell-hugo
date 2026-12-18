/**
 * Fades sections in as they arrive and marks the current section in the top bar.
 * Without IntersectionObserver, or with Reduce Motion, everything is simply visible.
 *
 * @param {ParentNode} root
 * @param {{reduced: boolean}} opts
 * @returns {{setReduced(r: boolean): void}}
 */
export function observeSections(root, { reduced }) {
  const items = [...root.querySelectorAll('.reveal-on-scroll')];
  const links = [...root.querySelectorAll('.bar a[href^="#"]')];
  let isReduced = reduced;

  const showAll = () => items.forEach((el) => el.classList.add('is-visible'));
  if (!('IntersectionObserver' in window)) {
    showAll();
    return { setReduced() {} };
  }

  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -10% 0px' });
  items.forEach((el) => reveal.observe(el));
  if (isReduced) showAll();

  const current = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((a) => {
        if (a.getAttribute('href') === `#${entry.target.id}`) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  root.querySelectorAll('main > section[id]').forEach((s) => current.observe(s));

  return {
    setReduced(r) {
      isReduced = r;
      if (r) showAll();
    },
  };
}
