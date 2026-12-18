import { displayText } from './lib/alphabetText.mjs';

/**
 * "Write in alien": the text box renders live in the chosen alphabet's font.
 *
 * @param {HTMLElement} root the element with [data-writer]
 * @param {{id: string, name: string, fontFamily: string, capitalsOnly: boolean, digraphs: object[]}[]} alphabets
 */
export function setupWriter(root, alphabets) {
  const input = root.querySelector('[data-writer-input]');
  const picker = root.querySelector('[data-writer-picker]');
  const out = root.querySelector('[data-writer-out]');
  const label = root.querySelector('[data-writer-label]');
  if (!input || !picker || !out || alphabets.length === 0) return;

  let current = alphabets[0];
  const buttons = new Map();

  const render = () => {
    const text = input.value.trim() === '' ? 'YOUR NAME' : input.value;
    out.style.fontFamily = `"${current.fontFamily}", monospace`;
    out.textContent = displayText(current, text);
    if (label) label.textContent = `${text} in ${current.name}`;
  };

  for (const alphabet of alphabets) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip';
    button.setAttribute('role', 'radio');
    button.textContent = alphabet.name;
    button.addEventListener('click', () => {
      current = alphabet;
      buttons.forEach((b, a) => b.setAttribute('aria-checked', String(a === alphabet)));
      render();
    });
    buttons.set(alphabet, button);
    picker.append(button);
  }
  buttons.get(current)?.setAttribute('aria-checked', 'true');
  buttons.forEach((b, a) => b.setAttribute('aria-checked', String(a === current)));
  input.addEventListener('input', render);
  render();
}
