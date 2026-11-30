import { useEffect, useState } from 'react';
import { pickLanguage, translations } from './i18n/index.js';
import { load, save } from './storage.js';

// Current language and its texts.
export function useLanguage() {
  const [language, setLanguage] = useState(() => pickLanguage(load('lang'), navigator.language));

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function changeLanguage(next) {
    setLanguage(next);
    save('lang', next);
  }

  return { language, changeLanguage, t: translations[language] };
}

// Light or dark theme. Without a saved choice it follows the system setting.
export function useTheme() {
  const [theme, setTheme] = useState(
    () => load('theme') ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    save('theme', next);
  }

  return { theme, toggleTheme };
}
