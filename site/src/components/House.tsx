import type { ReactNode } from 'react';
import { blueprintOf, visibleCategories, type Category, type Channel, type Lang, type Plan, type Viewer } from '../plan';

// Black, bone and orange are Halcon's own colours. The rooms add the warm walls.
const INK = '#120e0c';
const PAPER = '#f8f1e7';
const AMBER = '#ffb765';
const BLAZE = '#ff5500';
const FRAME = '#26201b';
const FRAME_EDGE = '#463c33';

const WALLS = ['#f0c79c', '#e98f5e', '#c65f45', '#dfa24f', '#84a8a2', '#d3a083'];
const SHIRTS = ['#d4412a', '#1f5660', '#5d3b63', '#2f4a78', '#5a7040', '#8c2f3d'];
const SKINS = ['#f6d6b6', '#c78c64', '#8a5842', '#fbe3cd'];
const HAIRS = [INK, '#5e3328', '#2a211d', '#a3512b'];

/** One of the people in the house: a game piece, with a headset when the room is a voice one. */
export function Peg({ x = 0, y = 0, n, headset }: { x?: number; y?: number; n: number; headset?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-13 0v-16a13 13 0 0 1 26 0V0z" fill={SHIRTS[n % SHIRTS.length]} />
      <circle cy="-37" r="10" fill={SKINS[n % SKINS.length]} />
      <path d="M-10.5-35.5c0-8.5 4-13 10.5-13s10.5 4.5 10.5 13c-2.5-4.5-6-6-10.5-6s-8 1.5-10.5 6z" fill={HAIRS[(n * 3) % HAIRS.length]} />
      {headset && (
        <>
          <path d="M-11.5-37a11.5 11.5 0 0 1 23 0" fill="none" stroke={PAPER} strokeWidth="2.6" />
          <rect x="-14" y="-40" width="5" height="10" rx="2.5" fill={PAPER} />
          <rect x="9" y="-40" width="5" height="10" rx="2.5" fill={PAPER} />
        </>
      )}
    </g>
  );
}

function Bubble({ x, y, w, tip, fill = PAPER, text }: { x: number; y: number; w: number; tip: number; fill?: string; text?: string }) {
  return (
    <>
      <path d={`M${tip - 5} ${y + 20}h11l-7 9z`} fill={fill} />
      <rect x={x} y={y} width={w} height="22" rx="8" fill={fill} />
      {text ? (
        <text x={x + w / 2} y={y + 15.5} fontSize="12.5" fontWeight="700" textAnchor="middle" fill={INK}>
          {text}
        </text>
      ) : (
        <path d={`M${x + 9} ${y + 7.5}h${w - 18}M${x + 9} ${y + 14.5}h${(w - 18) * 0.6}`} stroke={INK} strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
      )}
    </>
  );
}

const Plant = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M0-13c-2-10-9-14-15-14 1 9 6 14 15 14zM0-13c2-12 9-17 15-18 0 10-5 18-15 18zM0-13c-5-9-4-19 0-26 5 8 5 17 0 26z" fill="#4c7a5a" />
    <path d="M-8-14H8L6 0H-6z" fill="#9c4a3e" />
  </g>
);

const Sofa = ({ children, color = '#2f5f68', shade = '#234a53' }: { children: ReactNode; color?: string; shade?: string }) => (
  <>
    <rect x="-52" y="-46" width="104" height="42" rx="13" fill={color} />
    {children}
    <rect x="-52" y="-20" width="104" height="17" rx="7" fill={shade} />
    <rect x="-60" y="-32" width="17" height="30" rx="8" fill={color} />
    <rect x="43" y="-32" width="17" height="30" rx="8" fill={color} />
    <path d="M-50-3v3M50-3v3" stroke={INK} strokeWidth="5" />
  </>
);

const Talk = ({ a, b }: { a: number; b: number }) => (
  <>
    <Peg x={-32} n={a} />
    <Peg x={32} n={b} />
    <Bubble x={-52} y={-84} w={46} tip={-32} />
    <Bubble x={8} y={-76} w={42} tip={32} fill={AMBER} />
  </>
);

const Calendar = ({ n }: { n: number }) => (
  <>
    <rect x="-50" y="-88" width="66" height="58" rx="4" fill={PAPER} />
    <path d="M-50-84a4 4 0 0 1 4-4h58a4 4 0 0 1 4 4v10h-66z" fill="#d4412a" />
    <path d="M-42-64h10v8h-10zM-22-64h10v8h-10zM-2-64h10v8H-2zM-42-48h10v8h-10zM-22-48h10v8h-10z" fill={INK} fillOpacity="0.18" />
    <path d="M-2-48h10v8H-2zM-22-64h10v8h-10z" fill="#1f5660" />
    <Peg x={38} n={n} />
  </>
);

const Notes = ({ n }: { n: number }) => (
  <>
    <rect x="-58" y="-88" width="78" height="54" rx="4" fill="#7a4230" />
    <rect x="-54" y="-84" width="70" height="46" fill="#b9764e" />
    <path d="M-49-79h15v14h-15zM-14-80h14v14h-14z" fill={PAPER} />
    <path d="M-31-77h14v14h-14z" fill={AMBER} />
    <path d="M-46-60h14v15h-14zM-3-61h14v14H-3z" fill="#a9c9c2" />
    <path d="M-27-58h15v14h-15z" fill="#f0a18a" />
    <Peg x={40} n={n} />
  </>
);

/** The dashed places wait for whoever joins: the room does not exist until then. */
const Lobby = ({ seats }: { seats: number[] }) => (
  <>
    {seats.map((x) => (
      <g key={x} transform={`translate(${x} 0)`} fill="none" stroke={INK} strokeOpacity="0.55" strokeWidth="2" strokeDasharray="4 3.5">
        <path d="M-12-1v-15a12 12 0 0 1 24 0v15z" />
        <circle cy="-37" r="9" />
      </g>
    ))}
    <circle cy="-72" r="13" fill={INK} />
    <path d="M0-78v12M-6-72H6" stroke={AMBER} strokeWidth="3" strokeLinecap="round" />
  </>
);

/** What happens in each channel, drawn on the floor of its room. The keys are the English channel names. */
const SCENES: Record<string, (lang: Lang) => ReactNode> = {
  rules: () => (
    <>
      <rect x="-44" y="-88" width="50" height="62" rx="3" fill={PAPER} />
      <rect x="-37" y="-81" width="26" height="6" rx="3" fill="#d4412a" />
      <path d="M-35-66h32M-35-56h32M-35-46h25M-35-36h29" stroke={INK} strokeOpacity="0.32" strokeWidth="3.5" strokeLinecap="round" />
      <Peg x={34} n={1} />
    </>
  ),
  welcome: (lang) => (
    <>
      <Plant x={-46} />
      <Peg x={-8} n={0} />
      <Bubble x={4} y={-80} w={48} tip={10} text={lang === 'it' ? 'Ciao!' : 'Hello!'} />
    </>
  ),
  'general-chat': () => <Talk a={3} b={5} />,
  everyday: () => <Talk a={4} b={2} />,
  Lounge: () => (
    <Sofa>
      <Peg x={-23} y={-8} n={2} headset />
      <Peg x={23} y={-8} n={4} headset />
    </Sofa>
  ),
  'Living Room': () => (
    <Sofa color="#8c3a35" shade="#6f2b29">
      <Peg x={-23} y={-8} n={3} headset />
      <Peg x={23} y={-8} n={1} headset />
    </Sofa>
  ),
  'Regulars Voice': () => (
    <Sofa color="#33434f" shade="#263440">
      <Peg x={-23} y={-8} n={4} headset />
      <Peg x={23} y={-8} n={0} headset />
    </Sofa>
  ),
  'clan-chat': () => (
    <>
      <path d="M-13-82h26v40L0-51l-13 9z" fill="#1f5660" />
      <path d="m0-77 2.6 5.3 5.8.8-4.2 4.1 1 5.8L0-63.7-5.2-61l1-5.8-4.2-4.1 5.8-.8z" fill={AMBER} />
      <Peg x={-34} n={5} />
      <Peg x={34} n={3} />
    </>
  ),
  'regulars-chat': () => (
    <>
      <path d="m0-84 5 10.2 11.3 1.7-8.2 8 1.9 11.2L0-58.2l-10 5.3 1.9-11.2-8.2-8L-5-73.8z" fill={PAPER} />
      <Peg x={-34} n={2} />
      <Peg x={34} n={5} />
    </>
  ),
  Raid: () => (
    <>
      <Peg x={-46} y={-3} n={0} headset />
      <Peg x={46} y={-3} n={4} headset />
      <rect x="-30" y="-70" width="60" height="38" rx="4" fill={INK} />
      <rect x="-26" y="-66" width="52" height="30" rx="2" fill="#a9c9c2" />
      <path d="M0-61v20M-10-51h20" stroke={INK} strokeWidth="2.5" />
      <circle cy="-51" r="7" fill="none" stroke={INK} strokeWidth="2.5" />
      <path d="M-4-32h8v8h-8z" fill={INK} />
      <rect x="-64" y="-24" width="128" height="7" rx="3" fill="#5b2f28" />
      <path d="M-56-17V0M56-17V0" stroke="#5b2f28" strokeWidth="6" />
    </>
  ),
  'find-a-squad': () => <Notes n={0} />,
  'find-players': () => <Notes n={1} />,
  'Create Trio': () => <Lobby seats={[-36, 0, 36]} />,
  'Create Room': () => <Lobby seats={[-22, 22]} />,
  clips: () => (
    <>
      <rect x="-40" y="-84" width="80" height="50" rx="5" fill={INK} />
      <rect x="-35" y="-79" width="70" height="40" rx="2" fill="#d4412a" />
      <path d="M-7-69v20l17-10z" fill={PAPER} />
      <rect x="-50" y="-24" width="100" height="21" rx="4" fill="#3a5a5e" />
      <path d="M-4-34h8v10h-8zM-42-3v3M42-3v3" fill={INK} stroke={INK} strokeWidth="4" />
      <circle cx="-30" cy="-13.5" r="5" fill={PAPER} />
      <circle cx="-14" cy="-13.5" r="5" fill={PAPER} />
    </>
  ),
  'live-now': () => (
    <>
      <rect x="-56" y="-86" width="82" height="54" rx="5" fill={INK} />
      <path d="M-51-81h72v44h-72z" fill="#f3a35f" />
      <circle cx="4" cy="-62" r="9" fill="#fdebd0" />
      <path d="M-51-54l16-12 14 9 14-13 14 14 14-7v26h-72z" fill="#c9573a" />
      <path d="M-51-44c22-7 48 5 72-3v10h-72z" fill="#3a211d" />
      <rect x="-47" y="-77" width="22" height="11" rx="3" fill="#d92b3a" />
      <circle cx="-36" cy="-71.5" r="2.6" fill={PAPER} />
      <path d="M-26-32h22v6h-22z" fill={INK} />
      <path d="M-34-26h38V0h-38z" fill="#3a5a5e" />
      <Peg x={42} n={2} headset />
    </>
  ),
  schedule: () => <Calendar n={3} />,
  plans: () => <Calendar n={5} />,
  suggestions: () => (
    <>
      <path d="M-24-88a12 12 0 0 1 7 21.7V-60h-14v-6.3A12 12 0 0 1-24-88z" fill={PAPER} />
      <path d="M-30-57h12M-28-52h8" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M-34-36h20v-9h-20z" fill={PAPER} />
      <rect x="-46" y="-38" width="44" height="38" rx="4" fill="#1f5660" />
      <path d="M-34-29h20" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <Peg x={30} n={4} />
    </>
  ),
  photos: () => (
    <>
      <path d="M-58-86q58 18 116 0" fill="none" stroke={INK} strokeOpacity="0.6" strokeWidth="2" />
      {[
        [-36, '#a9c9c2', '#1f5660'],
        [0, '#f0c79c', '#c9573a'],
        [36, '#e3d3bd', '#33434f'],
      ].map(([x, sky, hill], i) => (
        <g key={i} transform={`translate(${x} ${i === 1 ? -78 : -82})`}>
          <path d="M-13 0h26v31h-26z" fill={PAPER} />
          <path d="M-10 3h20v18h-20z" fill={String(sky)} />
          <path d="M-10 21v-6l7-6 6 5 3-3 4 4v6z" fill={String(hill)} />
        </g>
      ))}
      <Peg x={-18} n={0} />
      <Peg x={18} n={3} />
    </>
  ),
  'game-night': () => (
    <>
      <Peg x={0} y={-10} n={4} />
      <Peg x={-44} n={0} />
      <Peg x={44} n={3} />
      <path d="M-5-24H5V0H-5z" fill="#5b2f28" />
      <rect x="-40" y="-29" width="80" height="8" rx="4" fill="#7a4230" />
      <rect x="-22" y="-39" width="10" height="10" rx="2" fill={PAPER} />
      <circle cx="-17" cy="-34" r="1.7" fill={INK} />
      <path d="M14-29v-5a4 4 0 0 1 8 0v5z" fill="#d4412a" />
      <circle cx="18" cy="-39" r="3" fill="#d4412a" />
    </>
  ),
  AFK: () => (
    <>
      <rect x="16" y="-90" width="34" height="38" rx="3" fill="#141c26" />
      <path d="M38-81a9 9 0 1 0 4 14 8 8 0 0 1-4-14z" fill="#fdebd0" />
      <rect x="-56" y="-34" width="7" height="34" rx="3" fill={INK} />
      <rect x="-54" y="-14" width="108" height="8" rx="3" fill={INK} />
      <path d="M50-14v14M-52-14V0" stroke={INK} strokeWidth="5" />
      <rect x="-49" y="-24" width="30" height="11" rx="5.5" fill={PAPER} />
      <circle cx="-32" cy="-28" r="10" fill={SKINS[1]} />
      <path d="M-42-29c0-7 4-10 10-10 4 0 8 2 9 6-6-1-12 0-19 4z" fill={HAIRS[1]} />
      <path d="M-22-14c0-12 6-16 16-16h36c12 0 20 6 20 16z" fill="#c65f45" />
      <text x="-20" y="-48" fontSize="14" fontWeight="700" fill={PAPER}>
        z
      </text>
      <text x="-9" y="-60" fontSize="18" fontWeight="700" fill={PAPER}>
        z
      </text>
    </>
  ),
  setup: () => (
    <>
      <rect x="-48" y="-84" width="44" height="84" rx="4" fill={INK} />
      {[-76, -57, -38, -19].map((y, i) => (
        <g key={y}>
          <rect x="-43" y={y} width="34" height="13" rx="2" fill="#33434f" />
          <circle cx="-36" cy={y + 6.5} r="2.4" fill={i === 2 ? AMBER : '#8fe0b0'} />
          <path d={`M-29 ${y + 6.5}h14`} stroke={INK} strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <Peg x={26} n={1} />
      <rect x="42" y="-15" width="24" height="15" rx="3" fill="#d4412a" />
      <path d="M49-15v-4h10v4" fill="none" stroke={INK} strokeWidth="2.5" />
    </>
  ),
  logs: () => (
    <>
      <rect x="-50" y="-88" width="74" height="88" rx="3" fill="#5b2f28" />
      <path d="M-45-83h64v22h-64zM-45-56h64v22h-64zM-45-29h64v24h-64z" fill="#38201c" />
      <path d="M-43-80h8v19h-8zM-24-79h7v18h-7zM-1-81h8v20h-8z" fill="#a9c9c2" />
      <path d="M-34-82h9v21h-9zM-15-78h12v17h-12z" fill={PAPER} />
      <path d="M-43-53h7v19h-7zM-21-54h9v20h-9zM4-52h7v18H4z" fill="#f0a18a" />
      <path d="M-35-51h12v17h-12zM-10-53h8v19h-8z" fill={AMBER} />
      <path d="M-43-26h10v21h-10zM-16-24h8v19h-8z" fill={PAPER} />
      <path d="M-31-25h7v20h-7zM-6-26h10v21H-6z" fill="#a9c9c2" />
      <Peg x={44} n={3} />
    </>
  ),
};

function Room({ channel, x, floor, w, h, wall, dark, lang }: { channel: Channel; x: number; floor: number; w: number; h: number; wall: string; dark: boolean; lang: Lang }) {
  const asleep = channel.name.en === 'AFK';
  const voice = channel.kind === 'voice' || channel.kind === 'lobby';
  const scale = Math.min(1, (w - 8) / 134, (h - 22) / 96);
  return (
    <g transform={`translate(${x + w / 2} ${floor})`} className={dark ? 'room is-dark' : 'room'}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={asleep ? '#2d3d4d' : wall} />
      <rect x={-w / 2} y={-h} width={w} height="5" fill={INK} opacity="0.16" />
      <rect x={-w / 2} y={-6} width={w} height="6" fill={INK} opacity="0.3" />
      <g transform={`translate(0 -4) scale(${scale})`}>{SCENES[channel.name.en]?.(lang)}</g>
      <g transform={`translate(${-w / 2 + 9} ${-h + 20})`} fill={asleep ? PAPER : INK} stroke={asleep ? PAPER : INK} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {voice ? (
          <>
            <path d="M.5-7v5h2.5l3.5 3v-11L3-7z" />
            <path d="M9.5-8a4.5 4.5 0 0 1 0 7" fill="none" />
          </>
        ) : (
          <path d="M4.5-10 3 1M9-10 7.5 1M.5-6.5h11M0-2.5h11" fill="none" />
        )}
        <text x="16" fontSize={w < 120 ? 12 : 14.5} fontWeight="600" stroke="none">
          {channel.name[lang]}
        </text>
      </g>
      <g className="shutter">
        <rect x={-w / 2} y={-h} width={w} height={h} fill="#171310" />
        <g transform={`translate(0 ${-h / 2})`}>
          <path d="M-7-2v-6a7 7 0 0 1 14 0v6" fill="none" stroke="#4d4238" strokeWidth="3.5" />
          <rect x="-11" y="-3" width="22" height="17" rx="4" fill="#4d4238" />
        </g>
      </g>
    </g>
  );
}

/** Halcon keeps watch from the roof. */
const Falcon = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y}) scale(1.3)`}>
    <path d="M10-8 25 15l-10-3-7-9z" fill="#3a322b" />
    <path d="M-9-33c8-6 21-1 23 12 1 8-1 15-5 20H-3c-8-6-12-13-10-21 1-5 2-8 4-11z" fill={PAPER} />
    <path d="M2-27c9 2 14 10 13 21l-5 6C3-5-1-15 2-27z" fill="#3a322b" />
    <path d="M-7-12h4M-6-7h4M-9-17h4" stroke="#3a322b" strokeWidth="2" strokeLinecap="round" />
    <path d="M-13-36a10.5 10.5 0 1 1 13 13c-6 1-12-4-13-13z" fill={PAPER} />
    <path d="M-12-38 1-41c3 5 1 11-4 14 0-5-3-8-9-8z" fill={INK} />
    <circle cx="-5" cy="-36.5" r="2.6" fill={BLAZE} />
    <path d="M-12-37c-5 0-8 3-8 8 2-2 5-3 9-3z" fill={BLAZE} />
    <path d="M-1 0v4M5 0v4" stroke={BLAZE} strokeWidth="2.5" strokeLinecap="round" />
  </g>
);

const SLAB = 12;
const WALL = 12;

interface Props {
  plan: Plan;
  lang: Lang;
  /** Rooms this person cannot enter have the light off. */
  viewer?: Viewer;
  /** One group of channels per floor, for phones. */
  narrow?: boolean;
  /** The sun going down behind the sign. */
  sun?: boolean;
  label: string;
  className?: string;
}

/** The server as a house cut in half: every room is a channel, and the staff has the top floor. */
export function House({ plan, lang, viewer = 'staff', narrow = false, sun = false, label, className }: Props) {
  const all = visibleCategories(plan, 'staff');
  const seen = new Set(visibleCategories(plan, viewer).map((c) => c.name.en));
  const counters = all.find((c) => c.feature === 'counters');
  const homes = all.filter((c) => c !== counters);
  const staff = homes.filter((c) => c.seenBy === 'staff');
  const rest = homes.filter((c) => c.seenBy !== 'staff');

  const rows: Category[][] = [];
  rest.forEach((c, i) => {
    // A group left without a neighbour moves in on the last floor.
    if (narrow || (i % 2 === 0 && i < rest.length - 1)) rows.push([c]);
    else rows.at(-1)!.push(c);
  });
  if (narrow) rows.at(-1)!.push(...staff);

  const width = narrow ? 372 : 712;
  const h = narrow ? 102 : 118;
  const step = h + SLAB;
  const top = -rows.length * step;
  const attic = staff.flatMap((c) => c.channels);
  const atticW = attic.length * 164 + WALL * 2;
  const roof = narrow ? top - SLAB : top - step - SLAB;
  const side = narrow ? 4 : 56;
  const height = narrow ? 112 - top : 610;
  const wallOf = (c: Category) => WALLS[homes.indexOf(c) % WALLS.length]!;

  const row = (cats: Category[], y: number, x0: number, w: number) => {
    const rooms = cats.flatMap((c) => c.channels.map((channel) => ({ c, channel })));
    const each = (w - WALL * 2 - (rooms.length - 1) * 8) / rooms.length;
    return (
      <g key={y}>
        <rect x={x0} y={y - step} width={w} height={step + 1} fill={FRAME} />
        <rect x={x0} y={y - step} width={w} height="3" fill={FRAME_EDGE} />
        {rooms.map(({ c, channel }, i) => (
          <Room
            key={channel.name.en}
            channel={channel}
            x={x0 + WALL + i * (each + 8)}
            floor={y}
            w={each}
            h={h}
            wall={wallOf(c)}
            dark={!seen.has(c.name.en)}
            lang={lang}
          />
        ))}
      </g>
    );
  };

  const signX = narrow ? 24 : 22;
  const signY = narrow ? top - SLAB : top;
  return (
    <svg className={className ? `house ${className}` : 'house'} viewBox={`${-side} ${-height} ${width + side * 2} ${height}`} role="img" aria-label={label}>
      {sun && <circle cx={narrow ? 150 : 176} cy={signY - (narrow ? 70 : 78)} r={narrow ? 150 : 226} fill={BLAZE} />}
      {/* The sign with the name of the server, and the numbers under it. */}
      <path d={`M${signX + 30} ${signY}v-40M${signX + 222} ${signY}v-40`} stroke={INK} strokeWidth="7" />
      <rect x={signX} y={signY - (counters ? 96 : 78)} width="252" height={counters ? 80 : 58} rx="3" fill={INK} />
      <text x={signX + 126} y={signY - (counters ? 53 : 34)} fontSize="42" fontWeight="800" textAnchor="middle" fill={PAPER} letterSpacing="1" className="sign">
        {blueprintOf(plan.type).server.toUpperCase()}
      </text>
      {counters && (
        <g fontSize="14" fontWeight="600" fill={AMBER}>
          <text x={signX + 118} y={signY - 28} textAnchor="end">
            {counters.channels[0]!.name[lang]}
          </text>
          <text x={signX + 136} y={signY - 28}>
            {counters.channels[1]!.name[lang]}
          </text>
        </g>
      )}
      {!narrow && row(staff, top, width - atticW, atticW)}
      <rect x={narrow ? -4 : width - atticW - 5} y={roof} width={(narrow ? width : atticW) + (narrow ? 8 : 10)} height={SLAB} rx="2" fill={FRAME} />
      {!narrow && <rect x="-5" y={top - 8} width={width - atticW + 5} height="8" fill={FRAME} />}
      {rows.map((cats, i) => row(cats, -i * step, 0, width))}
      {plan.features.includes('moderation') && <Falcon x={narrow ? width - 36 : width - atticW + 60} y={roof - 4} />}
    </svg>
  );
}

/** Roofs at night, behind the house. They stay low on the left, where the text is. */
export const City = () => (
  <svg className="city" viewBox="0 0 1440 300" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
    <path d="M0 216h84v-16h70v16h76v22h118v-34h26v-10h16v10h92v20h110V140h30v-18h18v18h90v160H0zM1290 300V132h52v-20h18v20h80v168z" fill="#171310" />
    <path d="M0 248h60v-12h14v12h132v20h172v-16h12v-12h12v12h12v-12h12v12h84v18h120v-44h130v74H0zM1290 300v-84h70v22h80v62z" fill="#0f0c0a" />
    <path d="M660 140V88M640 98h40M646 108h28M1400 132V74M1376 84h48M1384 94h32" stroke="#2f2a25" strokeWidth="3" />
    <path d="M14 264h9v16h-9zM27 264h9v16h-9zM286 276h9v14h-9zM299 276h9v14h-9zM440 214h9v15h-9zM453 214h9v15h-9zM612 158h9v16h-9zM625 158h9v16h-9zM1396 152h9v16h-9zM1409 152h9v16h-9zM1326 236h9v16h-9zM1339 236h9v16h-9z" fill="#ff5500" />
  </svg>
);
