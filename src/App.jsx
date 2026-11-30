import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import ExternalLink from './components/ExternalLink.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import { links } from './data.js';
import { useLanguage, useTheme } from './preferences.js';

export default function App() {
  const { language, changeLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Header
        t={t}
        language={language}
        onLanguageChange={changeLanguage}
        theme={theme}
        onThemeToggle={toggleTheme}
      />
      <main>
        <Hero t={t} />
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
