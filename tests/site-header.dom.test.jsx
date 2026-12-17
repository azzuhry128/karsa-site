import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { SiteHeader } from '../src/components/layout/SiteHeader';
import { links } from '../src/content/links';
import { site as siteContent } from '../src/content/site';

describe('site header DOM contract', () => {
  it('links the three business items to their external destinations', () => {
    render(<SiteHeader />);
    const expected = [
      ['Karsa 3D studio', links.drivePricelist],
      ['Karsa Cafe', links.driveMenu],
      ['Kontak Kami', links.linktree],
    ];
    expected.forEach(([name, href]) => {
      const link = screen.getByRole('link', { name: new RegExp(name) });
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  it('links Store to /store without opening a new tab', () => {
    render(<SiteHeader />);
    const store = screen.getByRole('link', { name: 'Store' });
    expect(store).toHaveAttribute('href', '/store');
    expect(store).not.toHaveAttribute('target');
  });

  it('does not render social links', () => {
    render(<SiteHeader />);
    ['WhatsApp', 'Instagram', 'TikTok'].forEach((name) => {
      expect(screen.queryByRole('link', { name })).toBeNull();
    });
  });
  describe('narrow header panel', () => {
    it('opens a panel listing the four links in order, Store last', () => {
      render(<SiteHeader />);
      fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));

      const panel = document.getElementById('site-menu');
      expect(panel).not.toBeNull();
      expect(panel.className).toContain('max-[400px]:flex');

      const panelLinks = within(panel).getAllByRole('link');
      expect(panelLinks.map((link) => link.getAttribute('href'))).toEqual([
        links.drivePricelist,
        links.driveMenu,
        links.linktree,
        '/store',
      ]);
      expect(within(panel).getByText('Karsa 3D studio')).toBeTruthy();
      expect(within(panel).getByText('Karsa Cafe')).toBeTruthy();
      expect(within(panel).getByText('Kontak Kami')).toBeTruthy();
      expect(within(panel).getByText('Store')).toBeTruthy();
    });

    it('closes again with the same control', () => {
      render(<SiteHeader />);
      fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
      fireEvent.click(screen.getByRole('button', { name: 'Close menu' }));
      expect(document.getElementById('site-menu')).toBeNull();
    });

    it('keeps the desktop navigation hidden below 400 px and shows the menu button there', () => {
      render(<SiteHeader />);
      expect(
        document.querySelector('nav[aria-label="' + siteContent.navLabel + '"]').className,
      ).toContain('max-[400px]:hidden');
      expect(document.querySelector('header').className).toContain('max-[400px]:h-auto');
      expect(screen.getByRole('button', { name: 'Open menu' }).className).toContain(
        'max-[400px]:flex',
      );
    });
  });
});
