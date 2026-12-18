/**
 * The letters of `text` as an alphabet draws them: one unit per glyph, with the English it stands for.
 * Port of `Alphabet.displayText` in the OWL app (OWL/Models/Alphabet.swift): capitals only where the alphabet has
 * no lowercase, and single glyphs for letter pairs such as Helix's TH, CH and ST.
 *
 * @param {{capitalsOnly: boolean, digraphs: {english: string, glyph: string}[]}} alphabet
 * @param {string} text
 * @param {number} [maxLength=120] limit in code points, applied before pairs are joined
 * @returns {{english: string, glyph: string}[]}
 */
export function glyphUnits(alphabet, text, maxLength = 120) {
  const cleaned = String(text ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ');
  const chars = [...cleaned].slice(0, maxLength);
  const digraphs = alphabet.digraphs ?? [];
  const units = [];
  for (let i = 0; i < chars.length; i++) {
    if (digraphs.length > 0) {
      const pair = (chars[i] + (chars[i + 1] ?? '')).toUpperCase();
      const match = digraphs.find((d) => d.english === pair);
      if (match) {
        units.push({ english: match.english, glyph: match.glyph });
        i += 1;
        continue;
      }
    }
    const english = chars[i].toUpperCase();
    const glyph = digraphs.length > 0 || alphabet.capitalsOnly ? english : chars[i];
    units.push({ english, glyph });
  }
  return units;
}

/**
 * `text` as it should be drawn in this alphabet's font.
 *
 * @param {{capitalsOnly: boolean, digraphs: {english: string, glyph: string}[]}} alphabet
 * @param {string} text
 * @param {number} [maxLength=120] limit in code points
 * @returns {string}
 */
export function displayText(alphabet, text, maxLength = 120) {
  return glyphUnits(alphabet, text, maxLength)
    .map((unit) => unit.glyph)
    .join('');
}
