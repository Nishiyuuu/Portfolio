import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { certificates, medScreens, repoHealthScreens, skills } from '../src/data.js';
import { languages, pickLanguage, translations } from '../src/i18n/index.js';

// Lists every key path, for example "hero.cv" or "projects.med.features.0".
function keys(value, prefix = '') {
  if (typeof value !== 'object') return [prefix];
  return Object.entries(value).flatMap(([key, child]) => keys(child, prefix ? `${prefix}.${key}` : key));
}

describe('translations', () => {
  it.each(languages)('%s has the same keys as English', (language) => {
    expect(keys(translations[language]).sort()).toEqual(keys(translations.en).sort());
  });

  it('chooses the saved language, then the browser language, then English', () => {
    expect(pickLanguage('uk', 'pl-PL')).toBe('uk');
    expect(pickLanguage(null, 'pl-PL')).toBe('pl');
    expect(pickLanguage('xx', 'de-DE')).toBe('en');
  });
});

describe('files used by the site', () => {
  const files = [
    'avatar.jpg',
    'cv.pdf',
    ...medScreens.map((screen) => screen.file),
    ...repoHealthScreens.map((screen) => screen.file),
    ...skills.map((skill) => skill.icon),
    ...certificates.map((certificate) => certificate.file),
  ];

  it.each(files)('public/%s exists', (file) => {
    expect(existsSync(new URL(`../public/${file}`, import.meta.url))).toBe(true);
  });

  it('404 page sends visitors to the home page', () => {
    const page = readFileSync(new URL('../public/404.html', import.meta.url), 'utf8');
    expect(page).toContain('url=/Portfolio/');
  });
});
