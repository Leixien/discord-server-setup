import type { Content } from '../content/en';

/** A made-up game scene: a paper bridge at dusk. Drawn here, no game artwork. */
function StreamPicture() {
  return (
    <svg className="stream-picture" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="640" height="360" fill="#f0b98d" />
      <circle cx="468" cy="150" r="58" fill="#fbe3bd" />
      <path d="M0 214 92 150l70 46 96-92 104 104 84-54 90 60 104-70v212H0z" fill="#d98a6c" />
      <path d="M0 262 120 214l96 40 120-34 130 44 174-58v154H0z" fill="#9a5a5c" />
      <path d="M0 236h176l22 124H0zM640 226H470l-26 134h196z" fill="#43313f" />
      <path d="M176 236c92 46 206 44 294-10l-4 22c-86 50-196 52-286 10z" fill="#f7ead2" />
      <path d="M214 253v-30M262 266v-34M314 271v-36M366 266v-34M414 252v-30M176 236c80 10 214 4 294-10" stroke="#f7ead2" strokeWidth="4" fill="none" />
      <path d="M300 262h10v-22h-10zM305 238a7 7 0 1 0 0-14 7 7 0 0 0 0 14z" fill="#22313b" />
      <path d="M58 236v-52h48v52M58 184l24-22 24 22zM532 226v-66h54v66M532 160l27-26 27 26z" fill="#2c2230" />
      <path d="M74 200h14v16H74zM550 178h16v18h-16z" fill="#f6c86b" />
      <path d="M0 330c120-26 250 8 360-6s190-22 280-4v40H0z" fill="#22313b" />
    </svg>
  );
}

export function Announcement({ t, stage }: { t: Content['twitch']; stage: 'live' | 'ended' }) {
  const live = stage === 'live';
  const [name, rest] = live ? t.liveLine : t.endedLine;
  return (
    <div className="message">
      <p className="author">
        <span className="bot-mark" aria-hidden="true">
          H
        </span>
        Halcon <span className="app">Bot</span>
      </p>
      <p className="line">
        {live && <span className="mention">{t.role}</span>} <span aria-hidden="true">{live ? '🔴' : '⚫'}</span> <strong>{name}</strong>
        {rest}
      </p>
      <div className={live ? 'embed' : 'embed is-over'}>
        <p className="embed-title">{t.streamTitle}</p>
        <p>
          {live ? (
            <>
              {t.playing[0]}
              <strong>{t.playing[1]}</strong>
              {t.playing[2]}
            </>
          ) : (
            t.ended
          )}
        </p>
        {live && <StreamPicture />}
      </div>
      {live && <span className="message-button">{t.watch}</span>}
    </div>
  );
}
