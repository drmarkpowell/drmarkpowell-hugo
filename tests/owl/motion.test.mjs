import test from 'node:test';
import assert from 'node:assert/strict';
import { prefersReducedMotion } from '../../assets/js/owl/lib/motion.mjs';

function fakeWindow(initial, search = '') {
  const listeners = new Set();
  const query = {
    matches: initial,
    addEventListener: (_, cb) => listeners.add(cb),
    removeEventListener: (_, cb) => listeners.delete(cb),
  };
  return {
    win: { matchMedia: () => query, location: { search } },
    flip(value) { query.matches = value; listeners.forEach((cb) => cb({ matches: value })); },
    count: () => listeners.size,
  };
}

test('reports the current preference', () => {
  assert.equal(prefersReducedMotion(fakeWindow(true).win).matches(), true);
  assert.equal(prefersReducedMotion(fakeWindow(false).win).matches(), false);
});
test('tells listeners when the preference changes, and stops after unsubscribe', () => {
  const f = fakeWindow(false);
  const seen = [];
  const off = prefersReducedMotion(f.win).onChange((v) => seen.push(v));
  f.flip(true);
  f.flip(false);
  off();
  f.flip(true);
  assert.deepEqual(seen, [true, false]);
  assert.equal(f.count(), 0);
});
test('?motion=reduce forces reduced motion for testing', () => {
  assert.equal(prefersReducedMotion(fakeWindow(false, '?motion=reduce').win).matches(), true);
});
