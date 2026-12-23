import clan from '../../blueprints/clan.json';
import friends from '../../blueprints/friends.json';
import streamer from '../../blueprints/streamer.json';

export type Lang = 'en' | 'it';
export const LANGS: readonly Lang[] = ['en', 'it'];
export type Text = Record<Lang, string>;

/** Who is looking: a guest, a member of the group, or the staff. Each one also sees what the ones before see. */
export type Viewer = 'everyone' | 'members' | 'staff';
const VIEWERS: readonly Viewer[] = ['everyone', 'members', 'staff'];

export type Feature = 'moderation' | 'rooms' | 'twitch' | 'counters';
export const FEATURES: readonly Feature[] = ['moderation', 'rooms', 'twitch', 'counters'];

export type ChannelKind = 'text' | 'readonly' | 'voice' | 'lobby' | 'counter';

export interface Channel {
  kind: ChannelKind;
  emoji: string;
  name: Text;
  purpose: Text;
  feature?: Feature;
}

export interface Category {
  emoji: string;
  name: Text;
  seenBy: Viewer;
  feature?: Feature;
  channels: Channel[];
}

export interface Role {
  id: string;
  name: Text;
  color: string;
  sees: Viewer;
  can: Text;
  feature?: Feature;
}

export type ServerType = 'clan' | 'streamer' | 'friends';

export interface Blueprint {
  id: ServerType;
  label: Text;
  /** Name of the made-up server used in the previews. */
  server: string;
  roles: Role[];
  categories: Category[];
}

export const BLUEPRINTS = [clan, streamer, friends] as unknown as readonly Blueprint[];

export interface Plan {
  type: ServerType;
  features: Feature[];
  /** The server is already in use, so it gets changed instead of built. */
  existing?: boolean;
}

/** Extras cost money, so none is picked in advance. */
export const DEFAULT_PLAN: Plan = { type: 'clan', features: [] };

/** In euros. The page, the questions and the request all read them from here. */
export const PRICES = {
  type: { clan: 45, streamer: 45, friends: 25 } satisfies Record<ServerType, number>,
  feature: { moderation: 15, rooms: 10, twitch: 15, counters: 5 } satisfies Record<Feature, number>,
  /** The least it takes: the rest depends on how much there is to change. */
  existing: 20,
  /** Per month, only for those who want it. */
  support: 10,
};

const FROM: Text = { en: 'from', it: 'da' };

export function euro(amount: number, lang: Lang): string {
  return new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(amount);
}

export const extraText = (amount: number, lang: Lang) => `+${euro(amount, lang)}`;
export const existingText = (lang: Lang) => `${FROM[lang]} ${extraText(PRICES.existing, lang)}`;

export function total(plan: Plan): number {
  return PRICES.type[plan.type] + plan.features.reduce((sum, f) => sum + PRICES.feature[f], 0) + (plan.existing ? PRICES.existing : 0);
}

/** An existing server has a starting price: the final one comes with the list of changes. */
export function totalText(plan: Plan, lang: Lang): string {
  return `${plan.existing ? `${FROM[lang]} ` : ''}${euro(total(plan), lang)}`;
}

export const REPO = 'https://github.com/Leixien/discord-server-setup';

export function blueprintOf(type: ServerType): Blueprint {
  return BLUEPRINTS.find((b) => b.id === type) ?? BLUEPRINTS[0]!;
}

const wanted = (item: { feature?: Feature }, plan: Plan) => !item.feature || plan.features.includes(item.feature);

/** The channels one kind of visitor finds in the sidebar, without empty categories. */
export function visibleCategories(plan: Plan, viewer: Viewer): Category[] {
  const level = VIEWERS.indexOf(viewer);
  return blueprintOf(plan.type)
    .categories.filter((c) => wanted(c, plan) && VIEWERS.indexOf(c.seenBy) <= level)
    .map((c) => ({ ...c, channels: c.channels.filter((ch) => wanted(ch, plan)) }))
    .filter((c) => c.channels.length > 0);
}

export function rolesFor(plan: Plan): Role[] {
  return blueprintOf(plan.type).roles.filter((r) => wanted(r, plan));
}

/** The name as it appears on Discord. */
export function channelTitle(channel: Channel, lang: Lang): string {
  return `${channel.emoji}┃${channel.name[lang]}`;
}

export function toggleFeature(plan: Plan, feature: Feature): Plan {
  const on = new Set(plan.features);
  if (!on.delete(feature)) on.add(feature);
  return { ...plan, features: FEATURES.filter((f) => on.has(f)) };
}

export const FEATURE_NAMES: Record<Feature, Text> = {
  moderation: { en: 'Moderation bot', it: 'Bot di moderazione' },
  rooms: { en: 'Voice rooms on demand', it: 'Stanze vocali su richiesta' },
  twitch: { en: 'Twitch alerts', it: 'Avvisi delle live Twitch' },
  counters: { en: 'Member counters', it: 'Contatori dei membri' },
};

const REQUEST: Record<Lang, Record<'title' | 'type' | 'fresh' | 'existing' | 'extras' | 'none' | 'price' | 'roles' | 'channels' | 'add', string>> = {
  en: {
    title: 'Discord server request',
    type: 'Type',
    fresh: 'new',
    existing: 'already exists',
    extras: 'Extras',
    none: 'none',
    price: 'Price',
    roles: 'Roles',
    channels: 'Channels',
    add: 'About my server (how many people, what to change):',
  },
  it: {
    title: 'Richiesta server Discord',
    type: 'Tipo',
    fresh: 'nuovo',
    existing: 'già esistente',
    extras: 'Extra',
    none: 'nessuno',
    price: 'Prezzo',
    roles: 'Ruoli',
    channels: 'Canali',
    add: 'Il mio server (quante persone, cosa cambiare):',
  },
};

/** The plan as plain text, ready to paste in a message. */
export function requestText(plan: Plan, lang: Lang, notes = ''): string {
  const w = REQUEST[lang];
  const categories = visibleCategories(plan, 'staff').map((c) => {
    const channels = c.channels.map((ch) => {
      const title = channelTitle(ch, lang);
      // The previews show example numbers: they don't belong in a request.
      return ch.kind === 'counter' ? title.split(':')[0] : title;
    });
    return `${c.emoji} ${c.name[lang]}: ${channels.join(', ')}`;
  });
  return [
    w.title,
    '',
    `${w.type}: ${blueprintOf(plan.type).label[lang]}`,
    `Server: ${plan.existing ? w.existing : w.fresh}`,
    `${w.extras}: ${plan.features.map((f) => FEATURE_NAMES[f][lang]).join(', ') || w.none}`,
    `${w.price}: ${totalText(plan, lang)}`,
    `${w.roles}: ${rolesFor(plan).map((r) => r.name[lang]).join(', ')}`,
    '',
    `${w.channels}:`,
    ...categories,
    '',
    w.add,
    notes.trim(),
  ].join('\n');
}

export function issueUrl(plan: Plan, lang: Lang, notes = ''): string {
  const query = new URLSearchParams({
    title: `${REQUEST[lang].title}: ${blueprintOf(plan.type).label[lang]}`,
    body: requestText(plan, lang, notes),
  });
  return `${REPO}/issues/new?${query}`;
}

/** The plan lives in the address, so a reload keeps it and the link can be shared. */
export function writePlan(plan: Plan): string {
  return `?type=${plan.type}&with=${plan.features.join('.') || 'none'}${plan.existing ? '&server=existing' : ''}`;
}

export function readPlan(search: string): Plan {
  const query = new URLSearchParams(search);
  if (!query.has('type') && !query.has('with')) return DEFAULT_PLAN;
  const type = BLUEPRINTS.find((b) => b.id === query.get('type'))?.id ?? DEFAULT_PLAN.type;
  // Copied links keep working whichever separator an app turns the dot into.
  const list = (query.get('with') ?? '').split(/[.,]/);
  const plan: Plan = { type, features: FEATURES.filter((f) => list.includes(f)) };
  if (query.get('server') === 'existing') plan.existing = true;
  return plan;
}
