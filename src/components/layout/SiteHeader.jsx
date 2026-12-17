'use client';

import { useState } from 'react';
import { nav } from '@/content/links';
import { site } from '@/content/site';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/icons/Icon';
import { Logo } from '@/components/layout/Logo';

const MENU_ID = 'site-menu';

export const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const businessItems = nav.filter((item) => item.id !== 'store');
  const store = nav.find((item) => item.id === 'store');

  return (
    <header className="sticky top-0 z-50 h-[96px] w-full rounded-bl-2xl rounded-br-2xl ring-1 ring-inset ring-karsa-line bg-karsa-white max-[400px]:h-auto desk:h-[160px]">
      <Container className="h-[96px] desk:h-full">
        <div className="relative flex h-[96px] w-full items-center justify-between desk:h-full">
          <div className="flex items-center max-[400px]:absolute max-[400px]:inset-x-0 max-[400px]:justify-center">
            <Logo />
          </div>

          <nav
            aria-label={site.navLabel}
            className="flex min-w-max shrink-0 items-center gap-[18px] max-[400px]:hidden desk:gap-[24px]"
          >
            {businessItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-fit items-center gap-[14px] whitespace-nowrap text-karsa-black"
              >
                <Icon name={item.icon} className="h-6 w-6" />
                <span className="t-nav hidden min-w-fit whitespace-nowrap desk:inline">{item.label}</span>
                <span className="sr-only"> {site.externalHint}</span>
              </a>
            ))}

            {store ? (
              <a
                href={store.href}
                className="t-button flex h-9 min-w-fit items-center gap-[10px] whitespace-nowrap rounded-full bg-karsa-primary px-6 text-karsa-text transition-colors duration-150 hover:bg-karsa-green"
              >
                <Icon name={store.icon} className="h-5 w-5" />
                <span>{store.label}</span>
              </a>
            ) : null}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={open ? MENU_ID : undefined}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="absolute right-0 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-karsa-black max-[400px]:flex"
          >
            <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
          </button>
        </div>
      </Container>

      {open ? (
        <nav
          id={MENU_ID}
          aria-label={site.navLabel}
          className="hidden w-full flex-col gap-1 border-t border-karsa-line py-4 max-[400px]:flex"
        >
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-[14px] px-6 py-3 text-karsa-black transition-colors hover:bg-karsa-watermark"
            >
              <Icon name={item.icon} className="h-6 w-6" />
              <span className="t-nav">{item.label}</span>
              {item.external ? <span className="sr-only"> {site.externalHint}</span> : null}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
};
