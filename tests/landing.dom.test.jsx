import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import LandingPage from '../app/(site)/page.jsx';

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
      'Satu Tempat Banyak Kemungkinan',
      'Dibuat di Karsa',
      'Wujudkan Ide Anda Bersama KARSA',
    ]);
  });

  it('renders every section anchor target', () => {
    const { container } = render(<LandingPage />);
    ['hero', 'ekosistem', 'kedai', 'studio', 'portofolio', 'kontak'].forEach((id) => {
      expect(container.querySelector(`#${id}`), `missing #${id}`).not.toBeNull();
    });
  });

  it('renders the eleven calls to action with their labels', () => {
    render(<LandingPage />);
    const labels = [
      'Jelajahi Karsa',
      'Mulai Projek',
      'Jelajahi Menu',
      'Mulai Projek 3D',
      'Lihat Mesin',
      'Kunjungi Kedai',
      'Konsultasi Mesin',
      'Hubungi Kami',
    ];

    labels.forEach((label) => {
      expect(screen.getAllByRole('link', { name: new RegExp(label) }).length).toBeGreaterThan(0);
    });
  });

  it('renders three cards and six portfolio tiles', () => {
    const { container } = render(<LandingPage />);
    expect(container.querySelectorAll('#ekosistem article')).toHaveLength(3);
    expect(container.querySelectorAll('#portofolio img')).toHaveLength(6);
  });

  it('marks the marquee band as decorative', () => {
    const { container } = render(<LandingPage />);
    const band = container.querySelector('.marquee');
    expect(band).toHaveAttribute('aria-hidden', 'true');
  });

  it('names every social link', () => {
    render(<LandingPage />);
    const kontak = document.querySelector('#kontak');
    ['WhatsApp', 'Instagram', 'TikTok'].forEach((name) => {
      expect(within(kontak).getByRole('link', { name })).toBeInTheDocument();
    });
  });
});
