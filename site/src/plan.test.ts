import { describe, expect, test } from 'vitest';
import { BLUEPRINTS, FEATURES, LANGS, channelTitle, issueUrl, readPlan, requestText, rolesFor, visibleCategories, writePlan, type Plan } from './plan';

const all: Plan = { type: 'clan', features: [...FEATURES] };
const none: Plan = { type: 'clan', features: [] };
const names = (plan: Plan, viewer: 'everyone' | 'members' | 'staff') =>
  visibleCategories(plan, viewer).flatMap((c) => c.channels.map((ch) => ch.name.en));

describe('blueprints', () => {
  test.each(BLUEPRINTS)('$id has both languages everywhere and valid Discord names', (bp) => {
    for (const c of bp.categories) {
      for (const lang of LANGS) {
        expect(c.name[lang]).toBeTruthy();
        for (const ch of c.channels) {
          expect(ch.purpose[lang]).toMatch(/[.]$/);
          expect(channelTitle(ch, lang).length).toBeLessThanOrEqual(100);
          if (ch.kind === 'text' || ch.kind === 'readonly') expect(ch.name[lang]).toMatch(/^[\p{Ll}\p{N}-]+$/u);
        }
      }
    }
    for (const r of bp.roles) for (const lang of LANGS) expect(r.name[lang] && r.can[lang]).toBeTruthy();
  });

  test.each(BLUEPRINTS)('$id shows a difference for every feature', (bp) => {
    for (const f of FEATURES) {
      const on = JSON.stringify(visibleCategories({ type: bp.id, features: [f] }, 'staff'));
      const off = JSON.stringify(visibleCategories({ type: bp.id, features: [] }, 'staff'));
      expect(on, f).not.toBe(off);
    }
  });
});

describe('what each person sees', () => {
  test('guests see neither the clan nor the admin channels', () => {
    expect(names(all, 'everyone')).not.toContain('clan-chat');
    expect(names(all, 'everyone')).not.toContain('logs');
    expect(names(all, 'members')).toContain('clan-chat');
    expect(names(all, 'members')).not.toContain('logs');
    expect(names(all, 'staff')).toContain('logs');
  });
  test('an empty category is never shown', () => {
    for (const bp of BLUEPRINTS) for (const c of visibleCategories({ type: bp.id, features: [] }, 'staff')) expect(c.channels.length).toBeGreaterThan(0);
  });
  test('extras add and remove their channels and roles', () => {
    expect(names(none, 'staff')).not.toContain('live-now');
    expect(names(all, 'staff')).toContain('live-now');
    expect(rolesFor(none).map((r) => r.id)).toEqual(['mod', 'member']);
    expect(rolesFor(all).map((r) => r.id)).toContain('alerts');
  });
});

describe('the request', () => {
  test('names the type, the extras and every channel', () => {
    const text = requestText(all, 'en');
    expect(text).toContain('Gaming clan');
    expect(text).toContain('Twitch alerts');
    expect(text).toContain('🔴┃live-now');
    expect(requestText(none, 'en')).toContain('Extras: none');
    expect(requestText(all, 'it')).toContain('Clan di gioco');
  });
  test('does not present the example numbers or name as a request', () => {
    expect(requestText(all, 'en')).not.toContain('128');
    expect(requestText(all, 'en')).not.toContain('Night Shift');
  });
  test('opens a prefilled issue', () => {
    const url = new URL(issueUrl(all, 'en'));
    expect(url.pathname).toBe('/Leixien/discord-server-setup/issues/new');
    expect(url.searchParams.get('body')).toBe(requestText(all, 'en'));
  });
  test('survives a reload through the address, and ignores nonsense', () => {
    expect(readPlan(writePlan({ type: 'streamer', features: ['twitch', 'rooms'] }))).toEqual({ type: 'streamer', features: ['rooms', 'twitch'] });
    expect(readPlan(writePlan(none))).toEqual(none);
    expect(readPlan('?type=nope&with=hack')).toEqual({ type: 'clan', features: [] });
    expect(readPlan('')).toEqual(all);
  });
});
