import { useState } from 'react';
import type { Content } from '../content/en';
import { issueUrl, requestText, type Lang, type Plan } from '../plan';

/** Keeps each channel name on one line. The copied text stays the same. */
function unbroken(text: string) {
  return text.split(/(\S+┃[^,\n]+)/).map((part, i) => (part.includes('┃') ? <span key={i}>{part}</span> : part));
}

export function Send({ t, lang, plan }: { t: Content['send']; lang: Lang; plan: Plan }) {
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('');
  const text = requestText(plan, lang, notes);

  const copy = async (value: string, done: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(done);
    } catch {
      setStatus(t.failed);
    }
  };

  return (
    <section className="send" id="send" aria-labelledby="send-title">
      <div className="send-text">
        <h2 id="send-title">{t.title}</h2>
        <p>{t.text}</p>
        <label className="notes">
          {t.notes}
          <small id="notes-hint">{t.notesHint}</small>
          <textarea rows={4} value={notes} aria-describedby="notes-hint" onChange={(e) => setNotes(e.target.value)} />
        </label>
        <div className="send-actions">
          <button type="button" className="button" onClick={() => copy(text, t.copied)}>
            {t.copy}
          </button>
          <button type="button" className="button is-quiet" onClick={() => copy('leixien', t.copiedName)}>
            {t.copyName}
          </button>
        </div>
        <p role="status" className="send-status">
          {status}
        </p>
        <p className="send-github">
          <a href={issueUrl(plan, lang, notes)}>{t.github}</a>. {t.githubNote}
        </p>
      </div>
      <figure className="window request">
        <figcaption>{t.preview}</figcaption>
        <pre tabIndex={0}>{unbroken(text)}</pre>
      </figure>
    </section>
  );
}
