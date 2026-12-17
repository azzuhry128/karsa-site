import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { closingLine, cta, ecosystem, features, hero, portfolio } from '../src/content/landing';
import { underConstruction } from '../src/content/store';

const publicDir = path.resolve(process.cwd(), 'public');
const imagePath = (src) => path.join(publicDir, src.replace(/^\//, ''));

describe('landing content contract', () => {
  it('keeps the hero copy verbatim and has no hero CTAs', () => {
    expect(hero.eyebrow).toBe('Ruang Kreasi Nusantara');
    expect(hero.heading).toBe('Ideas Make Real');
    expect(hero.body).toBe(
      'Dari cita rasa Nusantara hingga kreasi custom 3D dan teknologi produksi, KARSA menghadirkan ruang untuk menikmati, menciptakan, dan mewujudkan ide dalam satu ekosistem terpadu.',
    );
    expect(hero.ctas).toBeUndefined();
  });

  it('has exactly three business cards with the approved copy and no buttons', () => {
    expect(ecosystem.cards).toHaveLength(3);
    expect(ecosystem.heading).toBe('Ekosistem Kreasi KARSA');
    expect(ecosystem.cards.map((card) => card.title)).toEqual([
      'Karsa Cafe',
      'Karsa 3D Studio',
      'Mesin & perlengkapan',
    ]);
    ecosystem.cards.forEach((card) => {
      expect(card.body.length).toBeGreaterThan(40);
      expect(card.cta).toBeUndefined();
    });
  });

  it('has exactly two feature rows sharing one section heading and no buttons', () => {
    expect(features.rows).toHaveLength(2);
    expect(features.heading).toBe('Satu Tempat Banyak Kemungkinan');
    expect(features.rows.map((row) => row.id)).toEqual(['kedai', 'studio']);
    expect(features.rows[0].heading).toBe('Diskusi Santai Sambil Menikmati TST');
    expect(features.rows[1].heading).toBe('Pembelajaran Hingga Pengadaan Mesin');
    features.rows.forEach((row) => {
      expect(row.cta).toBeUndefined();
    });
  });

  it('keeps three portfolio tiles', () => {
    expect(portfolio.tiles).toHaveLength(3);
    expect(portfolio.heading).toBe('Dibuat di Karsa');
  });

  it('splits the closing heading into four tone segments and has no socials', () => {
    expect(cta.segments.map((segment) => segment.text).join('')).toBe(
      'Wujudkan Ide Anda Bersama KARSA',
    );
    expect(cta.segments.filter((segment) => segment.tone === 'accent')).toHaveLength(2);
    expect(cta.socials).toBeUndefined();
    expect(closingLine.text).toBe('IDEAS MADE REAL');
  });

  it('ships every referenced image and alt text', () => {
    const images = [
      hero.image,
      ...ecosystem.cards.map((card) => card.image),
      ...features.rows.map((row) => row.image),
      ...portfolio.tiles,
    ];

    images.forEach((image) => {
      expect(image.alt.length).toBeGreaterThan(12);
      expect(image.width).toBeGreaterThan(0);
      expect(image.height).toBeGreaterThan(0);
      expect(existsSync(imagePath(image.src)), `missing ${image.src}`).toBe(true);
    });
  });

  it('keeps the Store page copy', () => {
    expect(underConstruction.heading).toBe('site under construction');
    expect(underConstruction.home).toEqual({ label: 'Home', href: '/' });
  });
});
