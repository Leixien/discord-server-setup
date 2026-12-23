import { useEffect, useState } from 'react';
import { Announcement } from './components/Announcement';
import { Rooms, Twitch } from './components/Demos';
import { Planner } from './components/Planner';
import { Send } from './components/Send';
import { ChannelName, Sidebar } from './components/Server';
import { en } from './content/en';
import { it } from './content/it';
import { DEFAULT_PLAN, REPO, readPlan, visibleCategories, writePlan, type Lang, type Plan } from './plan';

// Without counters the whole list fits in the opening picture.
const HERO_PLAN: Plan = { ...DEFAULT_PLAN, features: DEFAULT_PLAN.features.filter((f) => f !== 'counters') };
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

  const liveNow = visibleCategories(DEFAULT_PLAN, 'staff')
    .flatMap((c) => c.channels)
    .find((c) => c.name.en === 'live-now')!;
  // Counters look the same to everyone: leaving them out keeps the difference in view.
  const compared: Plan = { ...plan, features: plan.features.filter((f) => f !== 'counters') };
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
          <div className="hero-text">
            <h1 id="hero-title">{t.hero.title}</h1>
            <p>{t.hero.text}</p>
            <a className="button" href="#plan">
              {t.hero.action}
            </a>
          </div>
          <div className="hero-picture" role="img" aria-label={t.hero.picture}>
            <div className="window" aria-hidden="true">
              <Sidebar plan={HERO_PLAN} lang={lang} viewer="members" selected="live-now" />
              <div className="pane">
                <p className="pane-title">
                  <ChannelName channel={liveNow} lang={lang} />
                </p>
                <Announcement t={{ ...t.twitch, streamTitle: t.twitch.earlierTitle }} stage="ended" />
                <Announcement t={t.twitch} stage="live" />
              </div>
            </div>
          </div>
        </section>

        <Planner t={t} lang={lang} plan={plan} onChange={changePlan} />

        <section className="views" aria-labelledby="views-title">
          <h2 id="views-title">{t.views.title}</h2>
          <figure className="view-guest">
            <figcaption>
              <strong>{t.views.guest}</strong>
              {plan.type === 'friends' ? t.views.guestFriends : t.views.guestText}
            </figcaption>
            <div className="window">
              <Sidebar plan={compared} lang={lang} viewer="everyone" />
            </div>
          </figure>
          <figure className="view-member">
            <figcaption>
              <strong>{t.views.member}</strong>
              {t.views.memberText}
            </figcaption>
            <div className="window">
              <Sidebar plan={compared} lang={lang} viewer="members" markPrivate />
            </div>
          </figure>
        </section>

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
                  <td>{then}</td>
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
          <div>
            <h3>{t.after.stays}</h3>
            <p>{t.after.staysText}</p>
          </div>
          <div>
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
