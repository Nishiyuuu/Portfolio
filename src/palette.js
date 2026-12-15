// Pure helpers for the command palette (Ctrl+K), kept apart so they can be tested.

// Keeps the actions whose label contains every word of the query, ignoring case and diacritics.
export function filterActions(actions, query) {
  const words = normalize(query).split(' ').filter(Boolean);
  if (words.length === 0) return actions;
  return actions.filter((action) => {
    const text = normalize(`${action.label} ${action.keywords ?? ''}`);
    return words.every((word) => text.includes(word));
  });
}

function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ł/g, 'l')
    .trim();
}

// Moves the highlighted row by `step`, wrapping around at both ends.
export function moveIndex(current, step, length) {
  if (length === 0) return 0;
  return (current + step + length) % length;
}
