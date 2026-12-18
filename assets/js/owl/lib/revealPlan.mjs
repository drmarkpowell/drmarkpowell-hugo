/**
 * When each letter tile of a one-line sign starts to resolve, left to right.
 *
 * @param {number} letters how many tiles
 * @param {{sweepMs?: number, settleMs?: number}} [opts] sweep: time the wipe takes across the sign;
 *   settle: time one tile takes to turn from glyph to English
 * @returns {{index: number, startMs: number, durationMs: number}[]}
 */
export function planReveal(letters, { sweepMs = 900, settleMs = 450 } = {}) {
  if (!Number.isFinite(letters) || letters <= 0) return [];
  return Array.from({ length: letters }, (_, index) => ({
    index,
    startMs: Math.round((index * sweepMs) / letters),
    durationMs: settleMs,
  }));
}
