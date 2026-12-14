import { describe, expect, it } from 'vitest';
import { ctas, links, nav, socials } from '../src/content/links';
import { routes } from '../src/content/routes';

const sectionIds = ['hero', 'ekosistem', 'kedai', 'studio', 'portofolio', 'kontak'];

const validHref = /^(#[\w-]+|\/[^\s]*|https:\/\/[^\s]+|mailto:[^\s]+)$/;

const allEntries = [
  ...nav.map((item) => ({ key: item.id, href: item.href })),
  ...Object.entries(ctas).map(([key, item]) => ({ key, href: item.href })),
  ...socials.map((item) => ({ key: item.id, href: item.href })),
];

describe('link registry', () => {
  it('has a valid destination for every entry', () => {
    allEntries.forEach((entry) => {
      expect(entry.href, `${entry.key} is empty`).toBeTruthy();
      expect(entry.href, `${entry.key} points at #`).not.toBe('#');
      expect(entry.href, `${entry.key} is malformed`).toMatch(validHref);
    });
  });

  it('uses in-page anchors that exist in the landing page', () => {
    const anchors = allEntries
      .filter((entry) => entry.href.startsWith('#'))
      .map((entry) => entry.href.slice(1));

    expect(anchors.length).toBeGreaterThan(0);
    anchors.forEach((anchor) => {
      expect(sectionIds, `unknown anchor #${anchor}`).toContain(anchor);
    });
  });

  it('declares external destinations for the store and socials', () => {
    const store = nav.find((item) => item.id === 'store');
    expect(store.external).toBe(true);
    expect(store.href.startsWith('https://')).toBe(true);
    socials.forEach((social) => {
      expect(social.href.startsWith('https://')).toBe(true);
    });
    expect(links.store).toContain('PLACEHOLDER');
  });

  it('keeps the route list in sync with the landing page', () => {
    expect(routes.map((route) => route.path)).toEqual(['/']);
    expect(routes[0].title).toBe('KARSA — Ideas Make Real');
  });

  it('names a future route for every intent', () => {
    const intents = [...nav, ...Object.values(ctas)].map((item) => item.intent).filter(Boolean);
    intents.forEach((intent) => {
      expect(intent.startsWith('/')).toBe(true);
    });
  });
});
