import type { ReactNode } from 'react';
import { blueprintOf, visibleCategories, type Category, type Channel, type ChannelKind, type Lang, type Plan, type Viewer } from '../plan';

export function KindIcon({ kind }: { kind: ChannelKind }) {
  const common = { viewBox: '0 0 20 20', className: 'kind', 'aria-hidden': true } as const;
  if (kind === 'text' || kind === 'readonly') {
    return (
      <svg {...common}>
        <path d="M8 3 6 17M14 3l-2 14M3.5 7.2h13M3 12.8h13" />
      </svg>
    );
  }
  if (kind === 'counter') {
    return (
      <svg {...common}>
        <path d="M6 9V6.5a4 4 0 0 1 8 0V9M4.5 9h11v7.5h-11z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M3.5 7.8v4.4h3l4 3.8V4l-4 3.8zM13.3 7.200a4 4 0 0 1 0 5.6M15.6 4.8a7.4 7.4 0 0 1 0 10.4" />
    </svg>
  );
}

export function ChannelName({ channel, lang }: { channel: Channel; lang: Lang }) {
  return (
    <>
      <span className="emoji" aria-hidden="true">
        {channel.emoji}
      </span>
      <span className="bar" aria-hidden="true">
        ┃
      </span>
      <span className="channel-name">{channel.name[lang]}</span>
    </>
  );
}

interface CategoryProps {
  category: Category;
  lang: Lang;
  /** English channel name: stable across languages. */
  selected?: string;
  onSelect?: (channel: Channel) => void;
  className?: string;
  /** Keeps its place on the board, empty. */
  hidden?: boolean;
}

export function CategoryBlock({ category, lang, selected, onSelect, className = '', hidden }: CategoryProps) {
  return (
    <div className={`category ${className}`} aria-hidden={hidden}>
      <p className="category-name">
        <span aria-hidden="true">{category.emoji}</span> {category.name[lang]}
      </p>
      <ul>
        {category.channels.map((channel) => {
          const inner = (
            <>
              <KindIcon kind={channel.kind} />
              <ChannelName channel={channel} lang={lang} />
            </>
          );
          const current = selected === channel.name.en;
          return (
            <li key={channel.name.en}>
              {onSelect ? (
                <button type="button" className="channel" aria-pressed={current} onClick={() => onSelect(channel)}>
                  {inner}
                </button>
              ) : (
                <span className={current ? 'channel is-current' : 'channel'}>{inner}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

interface SidebarProps extends Pick<CategoryProps, 'lang' | 'selected' | 'onSelect'> {
  plan: Plan;
  viewer: Viewer;
  children?: ReactNode;
}

/** The channel list of a Discord server, drawn from a blueprint. */
export function Sidebar({ plan, viewer, children, ...rest }: SidebarProps) {
  return (
    <div className="sidebar">
      <p className="server-name">{blueprintOf(plan.type).server}</p>
      {children}
      {visibleCategories(plan, viewer).map((category) => (
        <CategoryBlock key={category.name.en} category={category} {...rest} />
      ))}
    </div>
  );
}
