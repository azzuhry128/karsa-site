import { site } from '@/content/site';

export const Logo = () => (
  <a href="#hero" className="flex items-center gap-[14px]" aria-label={site.name}>
    <span
      className="block h-[56px] w-[56px] rounded-2xl bg-karsa-green desk:h-[92px] desk:w-[92px]"
      aria-hidden="true"
    />
    <span className="flex flex-col gap-[5px]">
      <span className="t-logo text-[30px] text-karsa-black desk:text-[52px]">Karsa</span>
      <span className="block h-px w-[55px] bg-karsa-black" aria-hidden="true" />
      <span className="text-[11px] font-medium leading-[1.1] tracking-[0.02em] text-karsa-black">
        {site.tagline}
      </span>
    </span>
  </a>
);
