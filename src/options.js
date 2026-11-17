export function splitOptions(options) {
  if (!options) return [];

  // Follow the first label's style so prose such as "group B." inside
  // parenthesized choices cannot create an extra answer button.
  const parenthesized = /^\s*\([A-G]\)\s+/.test(options);
  const dotted = /^\s*[A-G]\.\s+/.test(options);
  if (!parenthesized && !dotted) return [];

  const pattern = parenthesized
    ? /(?<![A-Za-z0-9])(\([A-G]\))\s+/g
    : /(?<![A-Za-z0-9])([A-G]\.)\s+/g;
  const matches = [...options.matchAll(pattern)].filter((match) => {
    if (parenthesized) return !/\bP\s*$/.test(options.slice(0, match.index));
    // Dotted choices can also mention named groups in their sentences.
    return !/\b(?:group|treatment|company|department|city)\s+$/i.test(options.slice(0, match.index));
  });
  return matches.map((match, index) => {
    const end = index + 1 < matches.length ? matches[index + 1].index : options.length;
    return {
      label: match[1].replace(/[.()]/g, ''),
      text: options.slice(match.index + match[1].length, end).trim(),
    };
  });
}
