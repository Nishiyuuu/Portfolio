import { useState } from 'react';
import { asset } from '../data.js';

// One large screenshot and a row of buttons to switch between them.
// `screens` is a list of { id, file }, `texts` has title, screens, chooseScreen and screensNote.
export default function Screenshots({ screens, texts }) {
  const [activeId, setActiveId] = useState(screens[0].id);
  const active = screens.find((screen) => screen.id === activeId);

  return (
    <figure className="screens">
      <a href={asset(active.file)} target="_blank" rel="noopener noreferrer">
        <img src={asset(active.file)} width="1280" height="800" alt={`${texts.title}: ${texts.screens[active.id]}`} />
      </a>
      <div className="screen-tabs" role="group" aria-label={texts.chooseScreen}>
        {screens.map((screen) => (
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
