import { useCallback, useEffect, useState } from 'react';
import About from './components/About.jsx';
import CommandPalette from './components/CommandPalette.jsx';
import Contact from './components/Contact.jsx';
import ExternalLink from './components/ExternalLink.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Snapshot from './components/Snapshot.jsx';
import { links } from './data.js';
import { useLanguage, useTheme } from './preferences.js';

export default function App() {
  const { language, changeLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <Header
        t={t}
        language={language}
        onLanguageChange={changeLanguage}
        theme={theme}
        onThemeToggle={toggleTheme}
        onPaletteOpen={() => setPaletteOpen(true)}
      />
      <CommandPalette
        t={t}
        open={paletteOpen}
        onClose={closePalette}
        onLanguageChange={changeLanguage}
        onThemeToggle={toggleTheme}
        theme={theme}
      />
      <main>
        <Hero t={t} />
        <Snapshot t={t} />
        <Projects t={t} />
        <Skills t={t} />
        <About t={t} />
        <Contact t={t} />
      </main>
      <footer className="footer">
        <div className="container">
          <span>© {new Date().getFullYear()} Vladyslav Bychkovskyi</span>
          <ExternalLink href={links.portfolioCode}>{t.footer}</ExternalLink>
        </div>
      </footer>
    </>
  );
}
