// OWL landing page entry point.
import { prefersReducedMotion } from './lib/motion.mjs';
import { readAlphabets } from './lib/alphabets.mjs';
import { startStarfield } from './starfield.mjs';
import { startHero } from './hero.mjs';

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

motion.onChange((reduced) => {
  setClass(reduced);
  controllers.forEach((c) => c.setReduced(reduced));
});
