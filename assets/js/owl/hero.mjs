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
  const build = (alphabet) => {
    sign.replaceChildren();
    sign.style.setProperty('--glyph-font', `"${alphabet.fontFamily}", monospace`);
    pill.textContent = alphabet.name;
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
      sign.append(wordEl);
    }
    return tiles;
  };

  const showFinished = (alphabet) => {
    sign.classList.remove('is-scanning', 'is-leaving');
    build(alphabet).forEach((t) => t.classList.add('is-read'));
  };

  const play = () => {
    if (stopped || isReduced) return;
    const alphabet = alphabets[current];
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
