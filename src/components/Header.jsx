import Logo from './Logo.jsx';
import { languages } from '../i18n/index.js';

// Ukrainian is "uk" for the browser, but visitors know the country code UA.
const languageLabels = { pl: 'PL', en: 'EN', uk: 'UA' };

// Cmd on Apple devices, Ctrl elsewhere.
const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '\u2318K' : 'Ctrl K';

const sections = ['projects', 'skills', 'about', 'contact'];

export default function Header({ t, language, onLanguageChange, theme, onThemeToggle, onPaletteOpen }) {
  const themeLabel = theme === 'dark' ? t.controls.lightTheme : t.controls.darkTheme;

  return (
    <header className="header">
      <div className="container header-row">
        <a className="brand" href="#top">
          <Logo className="brand-mark" />
          <span className="brand-name">Vladyslav Bychkovskyi</span>
        </a>

        <nav className="nav" aria-label={t.nav.menu}>
          {sections.map((id) => (
            <a key={id} href={`#${id}`}>
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="controls">
          <button type="button" className="palette-button" onClick={onPaletteOpen} aria-label={t.palette.open}>
            <SearchIcon />
            <kbd>{shortcut}</kbd>
          </button>
          <select
            value={language}
            onChange={(event) => onLanguageChange(event.target.value)}
            aria-label={t.controls.language}
          >
            {languages.map((code) => (
              <option key={code} value={code}>
                {languageLabels[code]}
              </option>
            ))}
          </select>
          <button type="button" className="theme-button" onClick={onThemeToggle} aria-label={themeLabel} title={themeLabel}>
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}
