import test from 'node:test';
import assert from 'node:assert/strict';
import { planReveal } from '../../assets/js/owl/lib/revealPlan.mjs';

test('no letters gives an empty plan', () => {
  assert.deepEqual(planReveal(0), []);
});
test('tiles start in order and finish within sweep plus settle', () => {
  const opts = { sweepMs: 900, settleMs: 400 };
  const plan = planReveal(5, opts);
  assert.equal(plan.length, 5);
  assert.equal(plan[0].startMs, 0);
  for (let i = 1; i < plan.length; i++) assert.ok(plan[i].startMs > plan[i - 1].startMs);
  const end = Math.max(...plan.map((t) => t.startMs + t.durationMs));
  assert.ok(end <= opts.sweepMs + opts.settleMs);
  assert.deepEqual(plan.map((t) => t.index), [0, 1, 2, 3, 4]);
});
test('one letter starts at zero', () => {
  assert.equal(planReveal(1)[0].startMs, 0);
});
