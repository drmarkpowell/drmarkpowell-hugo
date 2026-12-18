/** Reads the alphabet list that the page template embeds, with camelCase keys. */
export function readAlphabets(doc) {
  const node = doc.getElementById('owl-alphabets');
  if (!node) return [];
  try {
    return JSON.parse(node.textContent).map((a) => ({
      id: a.id,
      name: a.name,
      teaser: a.teaser,
      sample: a.sample,
      phrase: a.phrase,
      fontFamily: a.font_family,
      capitalsOnly: Boolean(a.capitals_only),
      digraphs: a.digraphs ?? [],
    }));
  } catch {
    return [];
  }
}
