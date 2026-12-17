import { site } from '@/content/site';

export const Logo = () => (
  <a href="#hero" className="block" aria-label={site.name}>
    {/* eslint-disable-next-line @next/next/no-img-element -- supplied logo asset, no optimisation applies */}
    <img
      src="/images/karsa-logo.webp"
      alt="Karsa — Ideas Make Real"
      width={1024}
      height={343}
      className="block h-[44px] w-auto desk:h-[88px]"
    />
  </a>
);
