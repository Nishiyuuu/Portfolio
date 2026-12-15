import { asset, links, repoHealthScreens } from '../data.js';
import ExternalLink from './ExternalLink.jsx';
import LocalTime from './LocalTime.jsx';
import Window, { toAddress } from './Window.jsx';

export default function Hero({ t }) {
  return (
    <section className="hero container" id="top">
      <div className="hero-text">
        <div className="hero-id">
          <img className="avatar" src={asset('avatar.jpg')} width="64" height="64" alt="Vladyslav Bychkovskyi" />
          <p className="status">
            <span className="status-main">
              <span className="status-dot" aria-hidden="true" />
              {t.hero.status}
            </span>
            <span className="status-place">
              {t.hero.place}
              <span className="status-time">
                <LocalTime />
              </span>
            </span>
          </p>
        </div>
        <h1 aria-label="Vladyslav Bychkovskyi">
          <span aria-hidden="true">Vladyslav</span>
          <span aria-hidden="true">Bychkovskyi</span>
        </h1>
        <p className="role">Frontend Developer</p>
        <p className="intro">{t.hero.intro}</p>
        <div className="actions">
          <ExternalLink className="button primary" href={links.repoHealthDemo}>
            {t.hero.demo}
          </ExternalLink>
          <a className="button" href={asset('cv.pdf')} download="Vladyslav_Bychkovskyi_CV.pdf">
            {t.hero.cv}
          </a>
        </div>
        <p className="hero-links">
          <ExternalLink href={links.github}>GitHub</ExternalLink>
          <a href="#contact">{t.hero.contact}</a>
        </p>
      </div>

      <figure className="hero-preview">
        <Window address={toAddress(links.repoHealthDemo)} live liveLabel={t.projects.live}>
          <ExternalLink href={links.repoHealthDemo}>
            <img
              src={asset(repoHealthScreens[1].file)}
              width="1280"
              height="800"
              alt={`${t.projects.repoHealth.title}: ${t.projects.repoHealth.screens.result}`}
            />
          </ExternalLink>
        </Window>
        <figcaption>{t.hero.previewCaption}</figcaption>
      </figure>
    </section>
  );
}
