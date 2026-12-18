import test from 'node:test';
import assert from 'node:assert/strict';
import { displayText } from '../../assets/js/owl/lib/alphabetText.mjs';

const HELIX = {
  capitalsOnly: false,
  digraphs: [
    { english: 'TH', glyph: '\uE000' },
    { english: 'CH', glyph: '\uE001' },
    { english: 'ST', glyph: '\uE002' },
  ],
};
const CAPS = { capitalsOnly: true, digraphs: [] };
const PLAIN = { capitalsOnly: false, digraphs: [] };

test('capitals-only alphabets uppercase', () => {
  assert.equal(displayText(CAPS, 'Mark'), 'MARK');
});
test('other alphabets keep case', () => {
  assert.equal(displayText(PLAIN, 'Mark'), 'Mark');
});
test('helix pairs become one glyph', () => {
  assert.equal(displayText(HELIX, 'This chest'), '\uE000IS \uE001E\uE002');
});
test('pairs scan left to right', () => {
  assert.equal(displayText(HELIX, 'STH'), '\uE002H');
});
test('empty input', () => {
  assert.equal(displayText(PLAIN, ''), '');
});
test('long input is cut to 120 code points', () => {
  assert.equal([...displayText(PLAIN, 'a'.repeat(500))].length, 120);
});
test('truncation never splits a surrogate pair', () => {
  assert.equal(displayText(PLAIN, 'a😀b', 2), 'a😀');
});
test('control characters become spaces', () => {
  assert.equal(displayText(PLAIN, 'a\nb\tc'), 'a b c');
});

import { glyphUnits } from '../../assets/js/owl/lib/alphabetText.mjs';
test('glyph units keep helix pairs together', () => {
  assert.deepEqual(glyphUnits(HELIX, 'This'), [
    { english: 'TH', glyph: '\uE000' },
    { english: 'I', glyph: 'I' },
    { english: 'S', glyph: 'S' },
  ]);
});
test('glyph units give the English capital for plain alphabets', () => {
  assert.deepEqual(glyphUnits(PLAIN, 'hi'), [
    { english: 'H', glyph: 'h' },
    { english: 'I', glyph: 'i' },
  ]);
});
