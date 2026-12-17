import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import LandingPage from '../app/(site)/page.jsx';

const removedLabels = [
  'Jelajahi Karsa',
  'Mulai Projek',
  'Jelajahi Menu',
  'Mulai Projek 3D',
  'Lihat Mesin',
  'Kunjungi Kedai',
  'Konsultasi Mesin',
];

describe('landing page DOM contract', () => {
  it('renders exactly one h1 with the hero headline', () => {
    render(<LandingPage />);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('Ideas Make Real');
  });

  it('renders every section heading in document order', () => {
    render(<LandingPage />);
    const h2s = screen.getAllByRole('heading', { level: 2 }).map((node) => node.textContent);
    expect(h2s).toEqual([
      'Ekosistem Kreasi KARSA',
      'Satu Tempat Banyak Kemungkinan',
      'Dibuat di Karsa',
      'Wujudkan Ide Anda Bersama KARSA',
    ]);
  });

  it('retains the section ids', () => {
    const { container } = render(<LandingPage />);
    ['hero', 'ekosistem', 'kedai', 'studio', 'portofolio', 'kontak'].forEach((id) => {
      expect(container.querySelector(`#${id}`), `missing #${id}`).not.toBeNull();
    });
  });

  it('renders only the Hubungi Kami call to action, linked to the Linktree', () => {
    render(<LandingPage />);
    const contact = screen.getByRole('link', { name: /Hubungi Kami/i });
    expect(contact).toHaveAttribute('href', 'https://linktr.ee/karyarasainovasi');
    expect(contact).toHaveAttribute('target', '_blank');
    removedLabels.forEach((label) => {
      expect(screen.queryByText(label), `${label} should be removed`).toBeNull();
    });
  });

  it('renders three cards and three portfolio tiles', () => {
    const { container } = render(<LandingPage />);
    expect(container.querySelectorAll('#ekosistem article')).toHaveLength(3);
    expect(container.querySelectorAll('#portofolio img')).toHaveLength(3);
  });

  it('renders the closing line as a single line of text', () => {
    const { container } = render(<LandingPage />);
    const line = container.querySelector('.t-closing');
    expect(line).not.toBeNull();
    expect(line.textContent).toBe('IDEAS MADE REAL');
    expect(container.querySelector('.marquee')).toBeNull();
  });

  it('renders no social links', () => {
    render(<LandingPage />);
    ['WhatsApp', 'Instagram', 'TikTok'].forEach((name) => {
      expect(screen.queryByRole('link', { name }), `${name} should be removed`).toBeNull();
    });
  });
});
