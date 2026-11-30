import { useState } from 'react';
import { links } from '../data.js';
import ExternalLink from './ExternalLink.jsx';

export default function Contact({ t }) {
  // 'idle', 'copied' or 'failed'
  const [status, setStatus] = useState('idle');
  const texts = t.contact;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <section className="section container center" id="contact">
      <h2>{texts.title}</h2>
      <p>{texts.text}</p>
      <p className="email">
        <a href={`mailto:${links.email}`}>{links.email}</a>
      </p>
      <div className="actions">
        <button type="button" className="button primary" onClick={copyEmail}>
          {texts.copy}
        </button>
        <ExternalLink className="button" href={links.telegram}>
          Telegram
        </ExternalLink>
        <ExternalLink className="button" href={links.linkedin}>
          LinkedIn
        </ExternalLink>
        <ExternalLink className="button" href={links.github}>
          GitHub
        </ExternalLink>
      </div>
      <p className="muted status" role="status">
        {status === 'copied' && texts.copied}
        {status === 'failed' && texts.copyFailed}
      </p>
    </section>
  );
}
