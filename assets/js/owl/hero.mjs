import { glyphUnits } from './lib/alphabetText.mjs';
import { planReveal } from './lib/revealPlan.mjs';

const SWEEP_MS = 1000;
const SETTLE_MS = 450;
const START_DELAY_MS = 350;
const HOLD_MS = 3200;
const LEAVE_MS = 600;

/**
 * The hero sign: glyphs in an invented alphabet resolve, tile by tile, into English, then the sign moves on to the
 * next alphabet. Reduce Motion shows the first sign finished and does not cycle.
 *
 * @param {HTMLElement} root the hero section
 * @param {{reduced: boolean, alphabets: object[]}} opts
 * @returns {{stop(): void, setReduced(r: boolean): void}}
 */
export function startHero(root, { reduced, alphabets }) {
  const sign = root.querySelector('[data-hero-sign]');
  const pill = root.querySelector('[data-hero-pill]');
  if (!sign || !pill || alphabets.length === 0) return { stop() {}, setReduced() {} };

  let isReduced = reduced;
  let timers = [];
  let current = 0;
  let stopped = false;

  const later = (ms, fn) => {
    const id = setTimeout(fn, ms);
    timers.push(id);
  };
  const clearTimers = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };

  /** Builds the tiles for one alphabet and returns them in reading order. */
  const build = (alphabet, target = sign) => {
    target.replaceChildren();
    target.style.setProperty('--glyph-font', `"${alphabet.fontFamily}", monospace`);
    const tiles = [];
    for (const word of alphabet.phrase.split(' ')) {
      const wordEl = document.createElement('span');
      wordEl.className = 'sign__word';
      for (const unit of glyphUnits(alphabet, word)) {
        if (!/[A-Z0-9]/.test(unit.english)) {
          const punct = document.createElement('span');
          punct.className = 'sign__punct';
          punct.textContent = unit.english;
          wordEl.append(punct);
          continue;
        }
        const tile = document.createElement('span');
        tile.className = 'tile';
        const glyph = document.createElement('span');
        glyph.className = 'tile__glyph';
        glyph.textContent = unit.glyph;
        const en = document.createElement('span');
        en.className = 'tile__en';
        en.textContent = unit.english;
        tile.append(glyph, en);
        wordEl.append(tile);
        tiles.push(tile);
      }
      target.append(wordEl);
    }
    return tiles;
  };

  /**
   * Holds the sign at the height of the tallest phrase for its current width, so a phrase that wraps onto more lines
   * does not move the page under it. Measured on a hidden copy, so the sign on screen is left alone.
   */
  const reserve = () => {
    const probe = sign.cloneNode(false);
    probe.removeAttribute('data-hero-sign');
    probe.style.cssText = `position: absolute; visibility: hidden; top: 0; left: 0; width: ${sign.offsetWidth}px;`;
    sign.parentElement.append(probe);
    const heights = alphabets.map((alphabet) => {
      build(alphabet, probe);
      return probe.offsetHeight;
    });
    probe.remove();
    sign.style.height = `${Math.max(...heights)}px`;
  };

  const showFinished = (alphabet) => {
    sign.classList.remove('is-scanning', 'is-leaving');
    pill.textContent = alphabet.name;
    build(alphabet).forEach((t) => t.classList.add('is-read'));
  };

  const play = () => {
    if (stopped || isReduced) return;
    const alphabet = alphabets[current];
    pill.textContent = alphabet.name;
    const tiles = build(alphabet);
    sign.classList.remove('is-leaving');
    sign.style.setProperty('--sweep', `${SWEEP_MS}ms`);
    later(START_DELAY_MS, () => {
      sign.classList.add('is-scanning');
      for (const step of planReveal(tiles.length, { sweepMs: SWEEP_MS, settleMs: SETTLE_MS })) {
        later(step.startMs, () => tiles[step.index].classList.add('is-read'));
      }
    });
    const done = START_DELAY_MS + SWEEP_MS + SETTLE_MS;
    later(done, () => sign.classList.remove('is-scanning'));
    later(done + HOLD_MS, () => sign.classList.add('is-leaving'));
    later(done + HOLD_MS + LEAVE_MS, () => {
      current = (current + 1) % alphabets.length;
      play();
    });
  };

  const settle = () => {
    clearTimers();
    if (isReduced) showFinished(alphabets[0]);
    else play();
  };
  settle();

  // Line breaks change with the width, and the glyph fonts may arrive after the first measurement.
  reserve();
  let width = sign.offsetWidth;
  window.addEventListener('resize', () => {
    if (sign.offsetWidth === width) return;
    width = sign.offsetWidth;
    reserve();
  });
  document.fonts?.ready.then(reserve);
  document.fonts?.addEventListener?.('loadingdone', reserve);

  return {
    stop() {
      stopped = true;
      clearTimers();
    },
    setReduced(r) {
      if (r === isReduced) return;
      isReduced = r;
      current = 0;
      settle();
    },
  };
}
