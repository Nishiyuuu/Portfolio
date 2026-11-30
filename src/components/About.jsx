import { asset, certificates } from '../data.js';

export default function About({ t }) {
  const texts = t.about;
  const education = [
    { id: 'master', years: `2026 – ${texts.now}` },
    { id: 'bachelor', years: '2023 – 2026' },
    { id: 'goit', years: `2024 – ${texts.now}` },
  ];

  return (
    <section className="section tinted" id="about">
      <div className="container about">
        <div>
          <h2>{texts.title}</h2>
          <p>{texts.text}</p>
          <h3>{texts.languagesTitle}</h3>
          <p>{texts.languages}</p>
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
        </div>

        <div>
          <h2>{texts.educationTitle}</h2>
          <ol className="timeline">
            {education.map((item) => (
              <li key={item.id}>
                <h3>{texts[item.id].name}</h3>
                <p className="muted">{item.years}</p>
                <p>{texts[item.id].text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
