import { useState } from 'react';
import { asset, skillGroups } from '../data.js';

const projectTitle = (t, id) => t.projects[id].title;

// Every skill is a button. Choosing one shows the projects where it was used.
export default function Skills({ t }) {
  const [selected, setSelected] = useState('React');
  const skill = skillGroups.flatMap((group) => group.skills).find((item) => item.name === selected);

  return (
    <section className="section container" id="skills">
      <header className="section-head">
        <h2>{t.skills.title}</h2>
        <p>{t.skills.intro}</p>
      </header>

      <div className="skills">
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div key={group.id} role="group" aria-labelledby={`skills-${group.id}`}>
              <h3 id={`skills-${group.id}`}>{t.skills.groups[group.id]}</h3>
              <ul className="skill-list">
                {group.skills.map((item) => (
                  <li key={item.name}>
                    <button
                      type="button"
                      aria-pressed={item.name === selected}
                      onClick={() => setSelected(item.name)}
                    >
                      {item.icon && <img src={asset(item.icon)} width="22" height="22" alt="" />}
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <aside className="skill-panel" aria-live="polite">
          <h3>{skill.name}</h3>
          {skill.projects.length > 0 ? (
            <>
              <p className="muted">{t.skills.usedIn}</p>
              <ul>
                {skill.projects.map((id) => (
                  <li key={id}>
                    <a href={`#project-${id}`}>{projectTitle(t, id)}</a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="muted">{t.skills.university}</p>
          )}
        </aside>
      </div>
    </section>
  );
}
