import { useState } from 'react';
import { asset, medScreens } from '../data.js';

// One large screenshot and a row of buttons to switch between them.
export default function Screenshots({ t }) {
  const [activeId, setActiveId] = useState(medScreens[0].id);
  const active = medScreens.find((screen) => screen.id === activeId);
  const texts = t.projects.med;

  return (
    <figure className="screens">
      <a href={asset(active.file)} target="_blank" rel="noopener noreferrer">
        <img src={asset(active.file)} width="1280" height="800" alt={`${texts.title}: ${texts.screens[active.id]}`} />
      </a>
      <div className="screen-tabs" role="group" aria-label={texts.chooseScreen}>
        {medScreens.map((screen) => (
          <button
            key={screen.id}
            type="button"
            aria-pressed={screen.id === activeId}
            onClick={() => setActiveId(screen.id)}
          >
            {texts.screens[screen.id]}
          </button>
        ))}
      </div>
      <figcaption>{texts.screensNote}</figcaption>
    </figure>
  );
}
