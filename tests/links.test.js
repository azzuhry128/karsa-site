import { describe, expect, it } from 'vitest';
import { ctas, links, nav } from '../src/content/links';
import { routes } from '../src/content/routes';

const validHref = /^(\/[^\s]*|https:\/\/[^\s]+|mailto:[^\s]+)$/;
const allEntries = [
  ...nav.map((item) => ({ key: item.id, href: item.href })),
  ...Object.entries(ctas).map(([key, item]) => ({ key, href: item.href })),
];

describe('link registry', () => {
  it('has a valid destination for every entry and no in-page anchors', () => {
    allEntries.forEach((entry) => {
      expect(entry.href, `${entry.key} is empty`).toBeTruthy();
      expect(entry.href, `${entry.key} points at #`).not.toBe('#');
      expect(entry.href, `${entry.key} is malformed`).toMatch(validHref);
    });
  });

  it('holds no placeholder URLs', () => {
    Object.values(links).forEach((url) => {
      expect(url, `${url} still contains a placeholder`).not.toContain('PLACEHOLDER');
    });
  });

  it('sends the three business items and Hubungi Kami to external URLs in new tabs', () => {
    const external = [...nav.filter((item) => item.id !== 'store'), ...Object.values(ctas)];
    expect(external).toHaveLength(4);
    external.forEach((item) => {
      expect(item.href.startsWith('https://')).toBe(true);
      expect(item.external).toBe(true);
    });
  });

  it('resolves Store to the internal /store route', () => {
    const store = nav.find((item) => item.id === 'store');
    expect(store.href).toBe('/store');
    expect(store.external).toBeUndefined();
    expect(routes.map((route) => route.path)).toContain('/store');
  });

  it('uses the configured Linktree and Drive URLs', () => {
    expect(nav.find((item) => item.id === 'kontak').href).toBe(links.linktree);
    expect(nav.find((item) => item.id === 'studio').href).toBe(links.drivePricelist);
    expect(nav.find((item) => item.id === 'kedai').href).toBe(links.driveMenu);
    expect(ctas.contact.href).toBe(links.linktree);
    expect(links.driveMenu).toBe(links.drivePricelist);
  });

  it('keeps the route list in sync with the two pages', () => {
    expect(routes.map((route) => route.path)).toEqual(['/', '/store']);
    expect(routes[0].title).toBe('KARSA — Ideas Make Real');
  });

  it('declares no pending intent or fallback fields', () => {
    [...nav, ...Object.values(ctas)].forEach((item) => {
      expect(item.intent).toBeUndefined();
      expect(item.fallback).toBeUndefined();
    });
  });
});
