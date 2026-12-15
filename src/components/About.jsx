import { asset, certificates, education, learning, links } from '../data.js';
import Tags from './Tags.jsx';

export default function About({ t }) {
  const texts = t.about;

  return (
    <section className="section band" id="about">
      <div className="container about">
        <div className="about-main">
          <h2>{texts.title}</h2>
          <p className="about-lead">{texts.text}</p>

          <h3>{texts.careTitle}</h3>
          <ul className="care">
            {texts.care.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>

          <h3>{texts.learningTitle}</h3>
          <Tags items={learning} />

          <h3>{texts.languagesTitle}</h3>
          <p>{texts.languages}</p>
        </div>

        <div className="about-education">
          <h2>{texts.educationTitle}</h2>
          <ol className="timeline">
            {education.map((item) => {
              const entry = texts[item.id];
              return (
                <li key={item.id}>
                  <h3>{entry.name}</h3>
                  <p className="years muted">
                    {item.from} – {item.to ?? texts.now}
                    <span>{entry.place}</span>
                  </p>
                  <p>{entry.text}</p>
                  <ul className="points">
                    {entry.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {item.projects.length > 0 && (
                    <p className="entry-links">
                      {item.projects.map((id) => (
                        <a key={id} href={`#project-${id}`}>
                          {t.projects[id].title}
                        </a>
                      ))}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>

          <h3>{texts.certificatesTitle}</h3>
          <ul className="certificates">
            {certificates.map((certificate) => (
              <li key={certificate.file}>
                <a href={asset(certificate.file)} target="_blank" rel="noopener noreferrer">
                  {certificate.name}
                </a>
                <span className="muted">{certificate.year}</span>
              </li>
            ))}
          </ul>
          <p className="documents">
            {texts.documents}{' '}
            <a href={`mailto:${links.email}?subject=${encodeURIComponent(texts.documentsSubject)}`}>{texts.documentsLink}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
