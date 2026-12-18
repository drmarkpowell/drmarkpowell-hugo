/**
 * The phone menu (a <details>) closes when a link inside it is used, on Escape, and on a tap outside it, so it never
 * sits over the section a visitor just jumped to.
 *
 * @param {ParentNode} root
 */
export function setupMenu(root) {
  const menu = root.querySelector('.bar__menu');
  if (!menu) return;
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
}
