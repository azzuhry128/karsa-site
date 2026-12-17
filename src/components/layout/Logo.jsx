import { site } from '@/content/site';

export const Logo = () => (
  <a href="#hero" className="block" aria-label={site.name}>
    {/* eslint-disable-next-line @next/next/no-img-element -- supplied logo asset, no optimisation applies */}
    <img
      src="/images/karsa-logo.jpg"
      alt="Karsa — Ideas Make Real"
      width={2048}
      height={685}
      className="block h-[44px] w-auto desk:h-[88px]"
    />
  </a>
);
