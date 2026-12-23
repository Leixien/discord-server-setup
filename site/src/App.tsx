import { useEffect, useState } from 'react';
import { Announcement } from './components/Announcement';
import { Rooms, Twitch, Views } from './components/Demos';
import { Planner } from './components/Planner';
import { Send } from './components/Send';
import { ChannelName, Sidebar } from './components/Server';
import { Switch } from './components/Switch';
import { en } from './content/en';
import { it } from './content/it';
import { BLUEPRINTS, REPO, readPlan, visibleCategories, writePlan, type Lang, type Plan } from './plan';

const HALCON = 'https://leixien.github.io/halcon-bot-landingpage/';

function firstLanguage(): Lang {
  const asked = new URLSearchParams(location.search).get('lang');
  if (asked === 'en' || asked === 'it') return asked;
  return navigator.language.toLowerCase().startsWith('it') ? 'it' : 'en';
}

export function App() {
  const [lang, setLang] = useState<Lang>(firstLanguage);
  const [plan, setPlan] = useState<Plan>(() => readPlan(location.search));
  const [touched, setTouched] = useState(false);
  const t = lang === 'it' ? it : en;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
  }, [lang, t]);

  // Each kind of server has its colour, and the whole page wears it.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.type = plan.type;
    // The phone's browser bar follows, once the fade is over.
    const timer = setTimeout(() => {
      const tint = getComputedStyle(root).getPropertyValue('--tint');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', tint);
    }, 500);
    return () => clearTimeout(timer);
  }, [plan.type]);

  // The address changes only after a choice: a first visit keeps the clean link.
  useEffect(() => {
    if (touched) history.replaceState(null, '', `${writePlan(plan)}&lang=${lang}${location.hash}`);
  }, [touched, plan, lang]);

  const changePlan = (next: Plan) => {
    setTouched(true);
    setPlan(next);
  };
  const changeLanguage = () => {
    setTouched(true);
    setLang(lang === 'it' ? 'en' : 'it');
  };

  // Without counters the list starts from the channels, and the alert is always there to open.
  const heroPlan: Plan = { type: plan.type, features: ['moderation', 'rooms', 'twitch'] };
  const liveNow = visibleCategories(heroPlan, 'staff')
    .flatMap((c) => c.channels)
    .find((c) => c.name.en === 'live-now')!;
  const other = lang === 'it' ? 'en' : 'it';

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <header className="top">
        <a className="brand" href="./">
          Leixien
        </a>
        <nav aria-label={t.nav.menu}>
          <a href="#plan">{t.nav.plan}</a>
          <a href="#how">{t.nav.how}</a>
          <a href="#questions">{t.nav.questions}</a>
        </nav>
        <button type="button" className="language" lang={other} onClick={changeLanguage}>
          {t.otherLanguage}
        </button>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title">{t.hero.title}</h1>
          <div className="hero-text">
            <p>{t.hero.text}</p>
            <a className="button" href="#plan">
              {t.hero.action}
            </a>
          </div>
          <div className="hero-demo">
            <Switch
              label={t.plan.who}
              options={BLUEPRINTS.map((b) => [b.id, t.hero.types[b.id]] as const)}
              value={plan.type}
              onChange={(type) => changePlan({ ...plan, type })}
            />
            <div className="window" role="img" aria-label={t.hero.picture}>
              <Sidebar key={plan.type} plan={heroPlan} lang={lang} viewer="members" selected="live-now" />
              <div className="pane">
                <p className="pane-title">
                  <ChannelName channel={liveNow} lang={lang} />
                </p>
                <Announcement t={t.twitch} stage="live" />
              </div>
            </div>
          </div>
        </section>

        <Planner t={t} lang={lang} plan={plan} onChange={changePlan} />

        <Views t={t.views} lang={lang} plan={plan} />
        <Rooms t={t.rooms} />
        <Twitch t={t.twitch} />

        <section className="moderation" aria-labelledby="moderation-title">
          <h2 id="moderation-title">{t.moderation.title}</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">{t.moderation.when}</th>
                <th scope="col">{t.moderation.then}</th>
              </tr>
            </thead>
            <tbody>
              {t.moderation.rows.map(([when, then]) => (
                <tr key={when}>
                  <td>{when}</td>
                  <td>
                    <mark>{then}</mark>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>{t.moderation.note}</p>
        </section>

        <section className="steps" id="how" aria-labelledby="how-title">
          <h2 id="how-title">{t.steps.title}</h2>
          <ol>
            {t.steps.list.map(([name, text]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="after" aria-labelledby="after-title">
          <h2 id="after-title">{t.after.title}</h2>
          <div className="stays">
            <h3>{t.after.stays}</h3>
            <p>{t.after.staysText}</p>
          </div>
          <div className="runs">
            <h3>{t.after.runs}</h3>
            <p>{t.after.runsText}</p>
            <p>
              <a href={HALCON}>{t.after.link}</a>
            </p>
          </div>
        </section>

        <section className="questions" id="questions" aria-labelledby="questions-title">
          <h2 id="questions-title">{t.questions.title}</h2>
          <div>
            {t.questions.list.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <Send t={t.send} lang={lang} plan={plan} />
      </main>
      <footer>
        <p>
          <a href={REPO}>{t.footer.source}</a>
        </p>
        <p>{t.footer.legal}</p>
      </footer>
    </>
  );
}
