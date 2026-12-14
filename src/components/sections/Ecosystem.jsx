import { ecosystem } from '@/content/landing';
import { ctas } from '@/content/links';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Button } from '@/components/ui/Button';

export const Ecosystem = () => (
  <section id="ekosistem" className="scroll-mt-[176px] pt-[123px]">
    <Container>
      <SectionHeader
        eyebrow={ecosystem.eyebrow}
        heading={ecosystem.heading}
        headingSize={ecosystem.headingSize}
        eyebrowGap={58}
        headingGap={22}
        lede={ecosystem.lede}
        ledeClassName="max-w-[460px]"
      />

      <div className="mt-[22px] grid grid-cols-1 gap-10 desk:grid-cols-3">
        {ecosystem.cards.map((card) => {
          const cta = ctas[card.cta];
          return (
            <article key={card.id} className="flex flex-col">
              <MediaFrame image={card.image} sizes="328px" />
              <h3 className="t-card-title mt-[13px] text-karsa-black">{card.title}</h3>
              <p className="t-body mt-3">{card.body}</p>
              <div className="mt-[22px] flex justify-end">
                <Button href={cta.href} size="sm">
                  {cta.label}
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </Container>
  </section>
);
