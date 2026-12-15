import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { certificates, education, clientdeskScreens, links, medScreens, repoHealthScreens, skillGroups, skills } from '../src/data.js';
import { filterActions, moveIndex } from '../src/palette.js';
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
    'favicon.svg',
    'favicon.ico',
    'apple-touch-icon.png',
    ...medScreens.map((screen) => screen.file),
    ...clientdeskScreens.map((screen) => screen.file),
    ...repoHealthScreens.map((screen) => screen.file),
    ...skills.filter((skill) => skill.icon).map((skill) => skill.icon),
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

describe('project links', () => {
  const urls = Object.entries(links).filter(([name]) => name !== 'email');

  it.each(urls)('%s is an https address', (name, url) => {
    expect(url.startsWith('https://')).toBe(true);
  });
});

describe('skills', () => {
  const projectIds = ['clientdesk', 'repoHealth', 'med', 'portfolio'];

  it('are unique and each group has a title in every language', () => {
    const names = skills.map((skill) => skill.name);
    expect(new Set(names).size).toBe(names.length);
    for (const language of languages) {
      for (const group of skillGroups) {
        expect(translations[language].skills.groups[group.id]).toBeTruthy();
      }
    }
  });

  it('point only to projects that have a title', () => {
    for (const skill of skills) {
      for (const id of skill.projects) {
        expect(projectIds).toContain(id);
        expect(translations.en.projects[id].title).toBeTruthy();
      }
    }
  });
});

describe('command palette', () => {
  const actions = [
    { label: 'Projects' },
    { label: 'Język: Polski', keywords: 'pl' },
    { label: 'Dark theme', keywords: 'theme' },
  ];

  it('returns everything for an empty query', () => {
    expect(filterActions(actions, '  ')).toEqual(actions);
  });

  it('matches every word, ignoring case and diacritics', () => {
    expect(filterActions(actions, 'jezyk pol').map((action) => action.label)).toEqual(['Język: Polski']);
    expect(filterActions(actions, 'THEME').map((action) => action.label)).toEqual(['Dark theme']);
    expect(filterActions(actions, 'xyz')).toEqual([]);
  });

  it('moves the highlighted row and wraps around', () => {
    expect(moveIndex(0, -1, 3)).toBe(2);
    expect(moveIndex(2, 1, 3)).toBe(0);
    expect(moveIndex(0, 1, 0)).toBe(0);
  });
});

describe('education', () => {
  it('has texts, places and bullet points in every language', () => {
    for (const language of languages) {
      for (const item of education) {
        const entry = translations[language].about[item.id];
        expect(entry.name && entry.place && entry.text).toBeTruthy();
        expect(entry.points.length).toBeGreaterThan(0);
      }
    }
  });

  it('links only to existing projects', () => {
    for (const item of education) {
      for (const id of item.projects) expect(translations.en.projects[id].title).toBeTruthy();
    }
  });
});
