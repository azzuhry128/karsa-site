import { marquee } from '@/content/landing';

const half = Array.from(
  { length: Math.max(1, Math.floor(marquee.repeat / 2)) },
  (_, index) => index,
);

const Track = () => (
  <span className="t-marquee flex text-karsa-primary">
    {half.map((index) => (
      <span key={index} className="pr-[48px]">
        {marquee.text}
      </span>
    ))}
  </span>
);

export const Marquee = () => (
  <div className="marquee mt-[33px] w-full" aria-hidden="true">
    <div className="marquee-track">
      <Track />
      <Track />
    </div>
  </div>
);
