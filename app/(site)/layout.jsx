import { site } from '@/content/site';
import { SiteHeader } from '@/components/layout/SiteHeader';

const SiteLayout = ({ children }) => (
  <>
    <a
      href="#konten"
      className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-karsa-primary focus:px-4 focus:py-2 focus:text-karsa-text"
    >
      {site.skipLink}
    </a>
    <SiteHeader />
    <main id="konten" className="flex-1">
      {children}
    </main>
  </>
);

export default SiteLayout;
