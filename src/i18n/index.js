import en from './en.js';
import pl from './pl.js';
import uk from './uk.js';

export const translations = { pl, en, uk };
export const languages = Object.keys(translations);

// Picks the first language: the saved one, then the browser one, then English.
export function pickLanguage(saved, browserLanguage = '') {
  if (languages.includes(saved)) return saved;
  const short = browserLanguage.slice(0, 2).toLowerCase();
  return languages.includes(short) ? short : 'en';
}
