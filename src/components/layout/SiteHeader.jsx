import { nav } from '@/content/links';
import { site } from '@/content/site';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/icons/Icon';
import { Logo } from '@/components/layout/Logo';

export const SiteHeader = () => {
  const anchorItems = nav.filter((item) => !item.external);
  const store = nav.find((item) => item.external);

  return (
    <header className="sticky top-0 z-50 h-[96px] w-full rounded-2xl border border-karsa-line bg-karsa-white desk:h-[160px]">
      <Container className="relative flex h-full -top-[3px] items-center justify-between">
        <Logo />

        <nav
          aria-label={site.navLabel}
          className="flex items-center gap-[18px] desk:gap-[24px]"
        >
          {anchorItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="flex items-center gap-[14px] text-karsa-black"
            >
              <Icon name={item.icon} className="h-6 w-6" />
              <span className="t-nav hidden desk:inline">{item.label}</span>
            </a>
          ))}

          {store ? (
            <a
              href={store.href}
              target="_blank"
              rel="noopener noreferrer"
              className="t-button flex h-9 items-center gap-[10px] rounded-full bg-karsa-primary px-6 text-karsa-text transition-colors duration-150 hover:bg-karsa-green"
            >
              <Icon name={store.icon} className="h-5 w-5" />
              <span>{store.label}</span>
              <span className="sr-only"> {site.externalHint}</span>
            </a>
          ) : null}
        </nav>
      </Container>
    </header>
  );
};
