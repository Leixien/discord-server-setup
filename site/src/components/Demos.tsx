import { useState } from 'react';
import type { Content } from '../content/en';
import { Announcement } from './Announcement';
import { House, Peg } from './House';
import { KindIcon } from './Server';
import { Switch } from './Switch';
import { visibleCategories, type Lang, type Plan, type Viewer } from '../plan';

const PEOPLE = ['Alex', 'Bea', 'Chris'];

/** One server, three people looking at it. */
export function Views({ t, lang, plan }: { t: Content['views']; lang: Lang; plan: Plan }) {
  const [viewer, setViewer] = useState<Viewer>('everyone');
  // The picture in words: the rooms with the light on.
  const open = visibleCategories(plan, viewer).flatMap((c) => c.channels.map((ch) => ch.name[lang]));
  const picture = `${{ everyone: t.guest, members: t.member, staff: t.staff }[viewer]}: ${open.join(', ')}`;
  const guest = plan.type === 'friends' ? t.guestFriends : t.guestText;
  return (
    <section className="views" aria-labelledby="views-title">
      <div className="views-text">
        <h2 id="views-title">{t.title}</h2>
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
      <House plan={plan} lang={lang} viewer={viewer} label={picture} className="is-wide" />
      <House plan={plan} lang={lang} viewer={viewer} label={picture} narrow className="is-narrow" />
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
        <div className="stage">
          <p>
            <KindIcon kind={people > 0 ? 'voice' : 'lobby'} />
            {people > 0 ? t.room : t.lobby}
            {people > 0 && <span className="seats">{people}/3</span>}
          </p>
          <ul>
            {PEOPLE.map((name, i) =>
              i < people ? (
                <li key={name}>
                  <span>{name}</span>
                  <svg viewBox="-17 -52 34 52" aria-hidden="true">
                    <Peg n={[0, 3, 4][i]!} headset />
                  </svg>
                </li>
              ) : (
                <li key={`${name}-free`} aria-hidden="true">
                  <svg viewBox="-17 -52 34 52" className="is-free">
                    <path d="M-12.500-.7v-15.300a12.500 12.500 0 0 1 25 0v15.300z" />
                    <circle cy="-37" r="9.500" />
                  </svg>
                </li>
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
