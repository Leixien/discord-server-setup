import { useState } from 'react';
import type { Content } from '../content/en';
import { Announcement } from './Announcement';
import { KindIcon } from './Server';

const PEOPLE = [
  { name: 'Alex', color: '#e8b53a' },
  { name: 'Bea', color: '#7fc7a1' },
  { name: 'Chris', color: '#8bb8e0' },
];

export function Rooms({ t }: { t: Content['rooms'] }) {
  const [people, setPeople] = useState(0);
  const [gone, setGone] = useState(false);
  const join = () => {
    setGone(false);
    setPeople((n) => Math.min(n + 1, PEOPLE.length));
  };
  const leave = () => {
    setGone(true);
    setPeople(0);
  };
  return (
    <section className="rooms" aria-labelledby="rooms-title" id="bot">
      <div className="rooms-text">
        <h2 id="rooms-title">{t.title}</h2>
        <p>{t.text}</p>
        <p>{t.size}</p>
      </div>
      <div className="rooms-demo">
        <div className="window room-list">
          <p className="channel">
            <KindIcon kind="lobby" />
            <span className="emoji" aria-hidden="true">
              ➕
            </span>
            <span className="bar" aria-hidden="true">
              ┃
            </span>
            <span className="channel-name">{t.lobby}</span>
          </p>
          {people > 0 && (
            <div className="open-room">
              <p className="channel">
                <KindIcon kind="voice" />
                <span className="channel-name">{t.room}</span>
                <span className="seats">{people}/3</span>
              </p>
              <ul>
                {PEOPLE.slice(0, people).map((p) => (
                  <li key={p.name}>
                    <span className="face" style={{ background: p.color }} aria-hidden="true">
                      {p.name[0]}
                    </span>
                    {p.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="demo-controls">
          <button type="button" className="button" onClick={join} disabled={people === PEOPLE.length}>
            {people === 0 ? t.join : t.add}
          </button>
          <button type="button" className="button is-quiet" onClick={leave} disabled={people === 0}>
            {t.leave}
          </button>
          <p role="status">{gone ? t.gone : t.status[people]}</p>
        </div>
      </div>
    </section>
  );
}

export function Twitch({ t }: { t: Content['twitch'] }) {
  const [stage, setStage] = useState<'live' | 'ended'>('live');
  return (
    <section className="twitch" aria-labelledby="twitch-title">
      <div className="twitch-text">
        <h2 id="twitch-title">{t.title}</h2>
        <p>{t.text}</p>
        <p>{t.alerts}</p>
      </div>
      <div className="twitch-demo">
        <div className="switch" role="group" aria-label={t.stageLabel}>
          {(['live', 'ended'] as const).map((s) => (
            <button key={s} type="button" aria-pressed={stage === s} onClick={() => setStage(s)}>
              {t.stages[s]}
            </button>
          ))}
        </div>
        <div className="window twitch-window" aria-live="polite">
          <Announcement t={t} stage={stage} />
        </div>
        <p className="caption">{t.sample}</p>
      </div>
    </section>
  );
}
