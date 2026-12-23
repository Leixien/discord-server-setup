import { useEffect, useState } from 'react';
import { Rooms, Twitch, Views } from './components/Demos';
import { City, House } from './components/House';
import { Planner } from './components/Planner';
import { Send } from './components/Send';
import { Switch } from './components/Switch';
import { en } from './content/en';
import { it } from './content/it';
import { BLUEPRINTS, FEATURES, REPO, readPlan, writePlan, type Lang, type Plan } from './plan';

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

  // The first picture shows a full house, whatever is picked further down.
  const heroPlan: Plan = { type: plan.type, features: [...FEATURES] };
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
          <City />
          <div className="hero-text">
            <h1 id="hero-title">{t.hero.title}</h1>
            <p className="lead">{t.hero.text}</p>
            <Switch
              label={t.plan.who}
              options={BLUEPRINTS.map((b) => [b.id, t.hero.types[b.id]] as const)}
              value={plan.type}
              onChange={(type) => changePlan({ ...plan, type })}
            />
            <div className="hero-action">
              <a className="button" href="#plan">
                {t.hero.action}
              </a>
              <p>{t.hero.price}</p>
            </div>
          </div>
          <House key={plan.type} plan={heroPlan} lang={lang} sun label={t.hero.picture} className="is-wide" />
          <House key={`${plan.type}-narrow`} plan={heroPlan} lang={lang} sun narrow label={t.hero.picture} className="is-narrow" />
        </section>

        <Planner t={t} lang={lang} plan={plan} onChange={changePlan} />

        <Views t={t.views} lang={lang} plan={plan} />
        <Rooms t={t.rooms} />
        <Twitch t={t.twitch} />

        <section className="moderation" aria-labelledby="moderation-title">
          <h2 id="moderation-title">{t.moderation.title}</h2>
          <img src="./img/halcon-640.webp" width="640" height="640" alt="" loading="lazy" />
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
