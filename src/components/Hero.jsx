import { asset, links } from '../data.js';
import ExternalLink from './ExternalLink.jsx';

export default function Hero({ t }) {
  return (
    <section className="hero container" id="top">
      <img className="avatar" src={asset('avatar.png')} width="150" height="150" alt="Vladyslav Bychkovskyi" />
      <h1>Vladyslav Bychkovskyi</h1>
      <p className="role">Frontend Developer</p>
      <p className="intro">{t.hero.intro}</p>
      <div className="actions">
        <a className="button primary" href={asset('cv.pdf')} download="Vladyslav_Bychkovskyi_CV.pdf">
          {t.hero.cv}
        </a>
        <ExternalLink className="button" href={links.github}>
          GitHub
        </ExternalLink>
        <a className="button" href="#contact">
          {t.hero.contact}
        </a>
      </div>
    </section>
  );
}
