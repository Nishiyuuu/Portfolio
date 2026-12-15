import {
  clientdeskScreens,
  clientdeskStack,
  links,
  medScreens,
  medStack,
  repoHealthScreens,
  repoHealthStack,
} from '../data.js';
import ExternalLink from './ExternalLink.jsx';
import Screenshots from './Screenshots.jsx';
import Tags from './Tags.jsx';
import { toAddress } from './Window.jsx';

const SHOWN_FEATURES = 3;

// A large project: screenshots in a browser frame, then text, stack and links.
function FeaturedProject({ id, texts, screens, stack, href, codeLabel, demoHref, demoLabel, liveLabel, moreLabel }) {
  const shown = texts.features.slice(0, SHOWN_FEATURES);
  const more = texts.features.slice(SHOWN_FEATURES);

  return (
    <article className="project" id={`project-${id}`}>
      <Screenshots
        screens={screens}
        texts={texts}
        address={toAddress(demoHref ?? href)}
        live={Boolean(demoHref)}
        liveLabel={liveLabel}
      />
      <div className="project-text">
        <h3>{texts.title}</h3>
        <p className="summary">{texts.summary}</p>
        <ul className="features">
          {shown.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        {more.length > 0 && (
          <details className="more">
            <summary>{moreLabel}</summary>
            <ul className="features">
              {more.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </details>
        )}
        <Tags items={stack} />
        <div className="actions">
          {demoHref && (
            <ExternalLink className="button primary" href={demoHref}>
              {demoLabel}
            </ExternalLink>
          )}
          <ExternalLink className={demoHref ? 'button' : 'button primary'} href={href}>
            {codeLabel}
          </ExternalLink>
        </div>
      </div>
    </article>
  );
}

export default function Projects({ t }) {
  const { med, repoHealth, clientdesk, portfolio, code, demo, live, more, title, intro } = t.projects;
  const shared = { codeLabel: code, demoLabel: demo, liveLabel: live, moreLabel: more };

  return (
    <section className="section band" id="projects">
      <div className="container">
        <header className="section-head">
          <h2>{title}</h2>
          <p>{intro}</p>
        </header>

        <FeaturedProject
          id="clientdesk"
          texts={clientdesk}
          screens={clientdeskScreens}
          stack={clientdeskStack}
          href={links.clientdeskCode}
          demoHref={links.clientdeskDemo}
          {...shared}
        />

        <FeaturedProject
          id="repoHealth"
          texts={repoHealth}
          screens={repoHealthScreens}
          stack={repoHealthStack}
          href={links.repoHealthCode}
          demoHref={links.repoHealthDemo}
          {...shared}
        />

        <FeaturedProject
          id="med"
          texts={med}
          screens={medScreens}
          stack={medStack}
          href={links.medSystemCode}
          demoHref={links.medDemo}
          {...shared}
        />

        <article className="small-project" id="project-portfolio">
          <div>
            <h3>{portfolio.title}</h3>
            <p>{portfolio.summary}</p>
            <Tags items={['React', 'Vite', 'CSS', 'Vitest', 'GitHub Actions']} />
          </div>
          <ExternalLink className="button" href={links.portfolioCode}>
            {code}
          </ExternalLink>
        </article>
      </div>
    </section>
  );
}
