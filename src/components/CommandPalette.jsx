import { useEffect, useMemo, useRef, useState } from 'react';
import { asset, links } from '../data.js';
import { languages } from '../i18n/index.js';
import { filterActions, moveIndex } from '../palette.js';

const languageNames = { pl: 'Polski', en: 'English', uk: 'Українська' };

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

// A keyboard-first menu (Ctrl+K or Cmd+K) to jump around the page and change settings.
export default function CommandPalette({ t, open, onClose, onLanguageChange, onThemeToggle, theme }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const texts = t.palette;

  const actions = useMemo(() => {
    const go = (id, label) => ({ group: texts.groups.go, label, run: () => scrollTo(id) });
    return [
      go('projects', t.nav.projects),
      go('project-clientdesk', t.projects.clientdesk.title),
      go('project-repoHealth', t.projects.repoHealth.title),
      go('project-med', t.projects.med.title),
      go('skills', t.nav.skills),
      go('about', t.nav.about),
      go('contact', t.nav.contact),
      ...languages.map((code) => ({
        group: texts.groups.settings,
        label: `${texts.language}: ${languageNames[code]}`,
        keywords: code === 'uk' ? 'uk ua' : code,
        run: () => onLanguageChange(code),
      })),
      {
        group: texts.groups.settings,
        label: theme === 'dark' ? t.controls.lightTheme : t.controls.darkTheme,
        keywords: 'theme dark light',
        run: onThemeToggle,
      },
      { group: texts.groups.links, label: 'GitHub', run: () => window.open(links.github, '_blank', 'noopener') },
      { group: texts.groups.links, label: 'LinkedIn', run: () => window.open(links.linkedin, '_blank', 'noopener') },
      { group: texts.groups.links, label: texts.email, keywords: 'mail', run: () => (window.location.href = `mailto:${links.email}`) },
      { group: texts.groups.links, label: t.hero.cv, keywords: 'cv resume', run: () => window.open(asset('cv.pdf'), '_blank', 'noopener') },
    ];
  }, [t, texts, theme, onLanguageChange, onThemeToggle]);

  const shown = filterActions(actions, query);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      inputRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  function run(action) {
    onClose();
    // Let the dialog disappear first, so scrolling is not interrupted.
    setTimeout(action.run, 0);
  }

  function onKeyDown(event) {
    if (event.key === 'Escape') {
      onClose();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index) => moveIndex(index, event.key === 'ArrowDown' ? 1 : -1, shown.length));
    } else if (event.key === 'Enter' && shown[active]) {
      event.preventDefault();
      run(shown[active]);
    }
  }

  return (
    <div className="palette-backdrop" onMouseDown={onClose}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label={texts.title}
        onMouseDown={(event) => event.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          placeholder={texts.placeholder}
          aria-label={texts.placeholder}
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={shown[active] ? `palette-item-${active}` : undefined}
          autoComplete="off"
          spellCheck="false"
        />
        <ul id="palette-list" role="listbox">
          {shown.length === 0 && <li className="palette-empty">{texts.empty}</li>}
          {shown.map((action, index) => (
            <li
              key={`${action.group}-${action.label}`}
              id={`palette-item-${index}`}
              role="option"
              aria-selected={index === active}
              className={index === active ? 'active' : undefined}
              onMouseEnter={() => setActive(index)}
              onClick={() => run(action)}
            >
              <span>{action.label}</span>
              <span className="palette-group">{action.group}</span>
            </li>
          ))}
        </ul>
        <p className="palette-hint">{texts.hint}</p>
      </div>
    </div>
  );
}
