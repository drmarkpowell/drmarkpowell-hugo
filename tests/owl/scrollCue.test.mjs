import test from 'node:test';
import assert from 'node:assert/strict';
import { cueVisible, CUE_HIDE_AFTER } from '../../assets/js/owl/scrollCue.mjs';

test('the hint shows at the top of the page', () => {
  assert.equal(cueVisible(0), true);
  assert.equal(cueVisible(CUE_HIDE_AFTER), true);
});

test('the hint hides once the page has scrolled', () => {
  assert.equal(cueVisible(CUE_HIDE_AFTER + 1), false);
  assert.equal(cueVisible(2000), false);
});
