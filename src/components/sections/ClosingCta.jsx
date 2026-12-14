import { cta } from '@/content/landing';
import { ctas, socials as socialLinks } from '@/content/links';
import { Heading } from '@/components/ui/Heading';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/icons/Icon';

const toneClass = {
  light: 'font-light text-karsa-black',
  accent: 'font-bold text-karsa-orange',
};

export const ClosingCta = () => (
  <section id="kontak" className="scroll-mt-[176px] pt-[45px]">
    <div className="mx-auto w-[calc(100%-72px)] max-w-[1208px]">
      <div className="relative flex flex-col items-center rounded-3xl border border-nord-darkest bg-karsa-white px-6 pb-8 pt-12 desk:h-[360px] desk:px-0 desk:pb-0 desk:pt-[91px]">
        <Heading as="h2" size="sans" className="max-w-[900px] text-center">
          {cta.segments.map((segment) => (
            <span key={segment.text} className={toneClass[segment.tone]}>
              {segment.text}
            </span>
          ))}
        </Heading>

        <div className="mt-8 desk:mt-[71px]">
          {cta.ctas.map((key) => {
            const item = ctas[key];
            return (
              <Button key={key} href={item.href} size="lg" external={item.external}>
                {item.label}
              </Button>
            );
          })}
        </div>

        <ul className="mt-8 flex items-center gap-5 desk:absolute desk:bottom-[77px] desk:right-[40px] desk:mt-0">
          {cta.socials.map((id) => {
            const social = socialLinks.find((entry) => entry.id === id);
            return (
              <li key={id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-karsa-black"
                  aria-label={social.label}
                >
                  <Icon name={social.icon} className="h-6 w-6" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </section>
);
