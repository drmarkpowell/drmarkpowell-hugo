// OWL landing page entry point.
import { prefersReducedMotion } from './lib/motion.mjs';
import { readAlphabets } from './lib/alphabets.mjs';
import { startStarfield } from './starfield.mjs';
import { startHero } from './hero.mjs';
import { observeSections } from './scroll.mjs';
import { setupWriter } from './writer.mjs';
import { setupMedia } from './media.mjs';
import { setupMenu } from './menu.mjs';
import { setupScrollCue } from './scrollCue.mjs';

const root = document.documentElement;
root.classList.remove('no-js');
root.classList.add('js');

const motion = prefersReducedMotion(window);
const setClass = (reduced) => root.classList.toggle('reduced', reduced);
setClass(motion.matches());

const controllers = [];
const alphabets = readAlphabets(document);

const canvas = document.querySelector('[data-starfield]');
if (canvas) controllers.push(startStarfield(canvas, { reduced: motion.matches() }));

const hero = document.getElementById('hero');
if (hero) controllers.push(startHero(hero, { reduced: motion.matches(), alphabets }));

setupMenu(document);
controllers.push(setupScrollCue(document));

const writer = document.querySelector('[data-writer]');
if (writer) setupWriter(writer, alphabets);

controllers.push(setupMedia(document, { reduced: motion.matches() }));
controllers.push(observeSections(document, { reduced: motion.matches() }));

motion.onChange((reduced) => {
  setClass(reduced);
  controllers.forEach((c) => c.setReduced(reduced));
});
