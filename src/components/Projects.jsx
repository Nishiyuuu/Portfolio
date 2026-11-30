import { links, medStack } from '../data.js';
import ExternalLink from './ExternalLink.jsx';
import Screenshots from './Screenshots.jsx';
import Tags from './Tags.jsx';

export default function Projects({ t }) {
  const { med, portfolio, code, title } = t.projects;

  return (
    <section className="section tinted" id="projects">
      <div className="container">
        <h2>{title}</h2>

        <article className="card featured">
          <Screenshots t={t} />
          <div>
            <h3>{med.title}</h3>
            <p>{med.summary}</p>
            <ul className="features">
              {med.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <Tags items={medStack} />
            <ExternalLink className="button primary" href={links.medSystemCode}>
              {code}
            </ExternalLink>
          </div>
        </article>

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
