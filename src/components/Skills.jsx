import { asset, otherSkills, skills } from '../data.js';
import Tags from './Tags.jsx';

export default function Skills({ t }) {
  return (
    <section className="section container center" id="skills">
      <h2>{t.skills.title}</h2>
      <ul className="skill-list">
        {skills.map((skill) => (
          <li key={skill.name}>
            <img src={asset(skill.icon)} width="34" height="34" alt="" />
            <span>{skill.name}</span>
          </li>
        ))}
      </ul>
      <p className="muted">{t.skills.other}</p>
      <Tags items={otherSkills} />
    </section>
  );
}
