import { useState } from 'react';
import type { Content } from '../content/en';
import { Announcement } from './Announcement';
import { CategoryBlock, KindIcon } from './Server';
import { Switch } from './Switch';
import { visibleCategories, type Lang, type Plan, type Viewer } from '../plan';

const PEOPLE = [
  { name: 'Alex', color: '#ffc83d' },
  { name: 'Bea', color: '#7fdca4' },
  { name: 'Chris', color: '#8ecbff' },
];

/** One server, three people looking at it. */
export function Views({ t, lang, plan }: { t: Content['views']; lang: Lang; plan: Plan }) {
  const [viewer, setViewer] = useState<Viewer>('everyone');
  // Counters look the same to everyone: leaving them out keeps the difference in view.
  const compared: Plan = { ...plan, features: plan.features.filter((f) => f !== 'counters') };
  const seen = new Set(visibleCategories(compared, viewer).map((c) => c.name.en));
  const guest = plan.type === 'friends' ? t.guestFriends : t.guestText;
  return (
    <section className="views" aria-labelledby="views-title">
      <h2 id="views-title">{t.title}</h2>
      <div className="views-choice">
        <Switch
          label={t.who}
          options={[
            ['everyone', t.guest],
            ['members', t.member],
            ['staff', t.staff],
          ]}
          value={viewer}
          onChange={setViewer}
        />
        <p role="status">{{ everyone: guest, members: t.memberText, staff: t.staffText }[viewer]}</p>
      </div>
      <div className="window board">
        {visibleCategories(compared, 'staff').map((c) => {
          const hidden = !seen.has(c.name.en);
          return (
            <CategoryBlock
              key={c.name.en}
              category={c}
              lang={lang}
              hidden={hidden}
              className={hidden ? 'is-hidden' : c.seenBy === 'everyone' ? '' : 'is-private'}
            />
          );
        })}
      </div>
    </section>
  );
}

export function Rooms({ t }: { t: Content['rooms'] }) {
  // One person inside, so the first look already shows a room.
  const [people, setPeople] = useState(1);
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
        <div className="window stage">
          <p className="channel">
            <KindIcon kind={people > 0 ? 'voice' : 'lobby'} />
            <span className="channel-name">{people > 0 ? t.room : t.lobby}</span>
            {people > 0 && <span className="seats">{people}/3</span>}
          </p>
          <ul>
            {PEOPLE.map((p, i) =>
              i < people ? (
                <li key={p.name} style={{ background: p.color }}>
                  <span className="face" aria-hidden="true">
                    {p.name[0]}
                  </span>
                  {p.name}
                </li>
              ) : (
                <li key={`${p.name}-free`} className="is-free" aria-hidden="true" />
              ),
            )}
          </ul>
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
        <Switch
          label={t.stageLabel}
          options={[
            ['live', t.stages.live],
            ['ended', t.stages.ended],
          ]}
          value={stage}
          onChange={setStage}
        />
        <div className="window twitch-window" aria-live="polite">
          <Announcement t={t} stage={stage} />
        </div>
        <p className="caption">{t.sample}</p>
      </div>
    </section>
  );
}
