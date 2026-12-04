import { links, medScreens, medStack, repoHealthScreens, repoHealthStack } from '../data.js';
import ExternalLink from './ExternalLink.jsx';
import Screenshots from './Screenshots.jsx';
import Tags from './Tags.jsx';

// A large card: screenshots on the left, text, stack and link on the right.
function FeaturedProject({ texts, screens, stack, href, codeLabel }) {
  return (
    <article className="card featured">
      <Screenshots screens={screens} texts={texts} />
      <div>
        <h3>{texts.title}</h3>
        <p>{texts.summary}</p>
        <ul className="features">
          {texts.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <Tags items={stack} />
        <ExternalLink className="button primary" href={href}>
          {codeLabel}
        </ExternalLink>
      </div>
    </article>
  );
}

export default function Projects({ t }) {
  const { med, repoHealth, portfolio, code, title } = t.projects;

  return (
    <section className="section tinted" id="projects">
      <div className="container">
        <h2>{title}</h2>

        <FeaturedProject
          texts={repoHealth}
          screens={repoHealthScreens}
          stack={repoHealthStack}
          href={links.repoHealthCode}
          codeLabel={code}
        />

        <FeaturedProject
          texts={med}
          screens={medScreens}
          stack={medStack}
          href={links.medSystemCode}
          codeLabel={code}
        />

        <article className="card small-project">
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
