import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import StorePage from '../app/(site)/store/page.jsx';

describe('store page DOM contract', () => {
  it('renders the under-construction heading', () => {
    render(<StorePage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('site under construction');
  });

  it('renders a Home link back to the landing page', () => {
    render(<StorePage />);
    const home = screen.getByRole('link', { name: 'Home' });
    expect(home).toHaveAttribute('href', '/');
  });

  it('renders no form and no landing-page sections', () => {
    const { container } = render(<StorePage />);
    expect(container.querySelector('form')).toBeNull();
    expect(container.querySelector('#portofolio')).toBeNull();
    expect(container.querySelector('.marquee')).toBeNull();
  });
});
