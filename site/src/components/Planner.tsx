import { useEffect, useState } from 'react';
import type { Content } from '../content/en';
import {
  BLUEPRINTS,
  FEATURES,
  FEATURE_NAMES,
  PRICES,
  euro,
  existingText,
  extraText,
  rolesFor,
  toggleFeature,
  total,
  visibleCategories,
  type Lang,
  type Plan,
} from '../plan';
import { ChannelName, Sidebar } from './Server';

interface Props {
  t: Content;
  lang: Lang;
  plan: Plan;
  onChange: (plan: Plan) => void;
}

/** Which channel to open when a feature is turned on, so the effect is easy to spot. */
const SHOWS: Record<string, (kind: string, name: string) => boolean> = {
  moderation: (_, name) => name === 'logs',
  rooms: (kind) => kind === 'lobby',
  twitch: (_, name) => name === 'live-now',
  counters: (kind) => kind === 'counter',
};

export function Planner({ t, lang, plan, onChange }: Props) {
  const [selected, setSelected] = useState('rules');
  const channels = visibleCategories(plan, 'staff').flatMap((c) => c.channels.map((channel) => ({ channel, seenBy: c.seenBy })));
  const open = channels.find((c) => c.channel.name.en === selected) ?? channels.find((c) => c.channel.name.en === 'rules')!;

  // If the open channel leaves with its feature, go back to the rules.
  useEffect(() => {
    if (open.channel.name.en !== selected) setSelected(open.channel.name.en);
  }, [open, selected]);

  const toggle = (feature: (typeof FEATURES)[number]) => {
    const next = toggleFeature(plan, feature);
    onChange(next);
    if (!next.features.includes(feature)) return;
    const shown = visibleCategories(next, 'staff')
      .flatMap((c) => c.channels)
      .find((ch) => SHOWS[feature]!(ch.kind, ch.name.en));
    if (shown) setSelected(shown.name.en);
  };

  return (
    <section className="planner" id="plan" aria-labelledby="plan-title">
      <div className="planner-head">
        <h2 id="plan-title">{t.plan.title}</h2>
        <p>{t.plan.text}</p>
      </div>
      <form className="choices" onSubmit={(e) => e.preventDefault()}>
        <div className="options">
          <fieldset>
            <legend>{t.plan.who}</legend>
            {BLUEPRINTS.map((b) => (
              <label key={b.id} className="choice">
                <input type="radio" name="type" value={b.id} checked={plan.type === b.id} onChange={() => onChange({ ...plan, type: b.id })} />
                <span>{b.label[lang]}</span>
                <span className="price">{euro(PRICES.type[b.id], lang)}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="extras">
            <legend>{t.plan.what}</legend>
            {FEATURES.map((f) => (
              <label key={f} className="choice">
                <input type="checkbox" name="with" value={f} checked={plan.features.includes(f)} onChange={() => toggle(f)} />
                <span>
                  {FEATURE_NAMES[f][lang]}
                  <small>{t.plan.features[f]}</small>
                </span>
                <span className="price">{extraText(PRICES.feature[f], lang)}</span>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>{t.plan.existing}</legend>
            <label className="choice">
              <input
                type="checkbox"
                name="server"
                value="existing"
                checked={!!plan.existing}
                onChange={() => onChange({ ...plan, existing: !plan.existing })}
              />
              <span>
                {t.plan.existingYes}
                <small>{t.plan.existingText}</small>
              </span>
              <span className="price">{existingText(lang)}</span>
            </label>
          </fieldset>
        </div>
        <div className="total">
          <output>
            {plan.existing ? t.plan.totalFrom : t.plan.total} <strong>{euro(total(plan), lang)}</strong>
          </output>
          <a className="button" href="#send">
            {t.plan.next}
          </a>
        </div>
        <div className="terms">
          <p>{t.plan.terms}</p>
          <p>{t.plan.support}</p>
        </div>
      </form>
      <div className="window planner-window">
        <Sidebar plan={plan} lang={lang} selected={open.channel.name.en} onSelect={(c) => setSelected(c.name.en)}>
          <p className="example">{t.example}</p>
        </Sidebar>
        <div className="pane">
          <div className="pane-text" aria-live="polite">
            <h3>
              <ChannelName channel={open.channel} lang={lang} />
            </h3>
            <p className="purpose">{open.channel.purpose[lang]}</p>
            <p>
              {t.plan.seenBy[open.seenBy]} {t.plan.kind[open.channel.kind]}
            </p>
          </div>
          <div className="roles">
            <h3>{t.plan.roles}</h3>
            <dl>
              {rolesFor(plan).map((r) => (
                <div key={r.id}>
                  <dt>
                    <span className="dot" style={{ background: r.color }} aria-hidden="true" />
                    {r.name[lang]}
                  </dt>
                  <dd>{r.can[lang]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
