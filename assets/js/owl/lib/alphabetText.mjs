/**
 * Text as it should be drawn in an alphabet's font. Port of `Alphabet.displayText` in the OWL app
 * (OWL/Models/Alphabet.swift): capitals only where the alphabet has no lowercase, and single glyphs for
 * letter pairs such as Helix's TH, CH and ST.
 *
 * @param {{capitalsOnly: boolean, digraphs: {english: string, glyph: string}[]}} alphabet
 * @param {string} text
 * @param {number} [maxLength=120] limit in code points
 * @returns {string}
 */
export function displayText(alphabet, text, maxLength = 120) {
  const cleaned = String(text ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ');
  const clipped = [...cleaned].slice(0, maxLength).join('');
  const digraphs = alphabet.digraphs ?? [];
  if (digraphs.length === 0) return alphabet.capitalsOnly ? clipped.toUpperCase() : clipped;

  const letters = [...clipped.toUpperCase()];
  let out = '';
  for (let i = 0; i < letters.length; i++) {
    const pair = letters[i] + (letters[i + 1] ?? '');
    const match = digraphs.find((d) => d.english === pair);
    if (match) {
      out += match.glyph;
      i += 1;
    } else {
      out += letters[i];
    }
  }
  return out;
}
