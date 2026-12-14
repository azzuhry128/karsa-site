import { hero } from '@/content/landing';
import { ctas } from '@/content/links';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Button } from '@/components/ui/Button';
import { MediaFrame } from '@/components/ui/MediaFrame';

export const Hero = () => (
  <section id="hero" className="relative scroll-mt-[176px] pt-[62px]">
    {hero.watermark ? (
      // eslint-disable-next-line @next/next/no-img-element -- decorative inline SVG, no optimisation applies
      <img
        src={hero.watermark}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[-40px] top-[248px] hidden w-[520px] select-none desk:block"
      />
    ) : null}

    <Container className="relative grid grid-cols-1 items-center gap-10 desk:grid-cols-[523px_523px] desk:items-start desk:justify-between desk:gap-[18px]">
      <div className="desk:pt-[83px]">
        <Eyebrow>{hero.eyebrow}</Eyebrow>
        <Heading as="h1" size="xl" className="mt-8 max-w-[520px] desk:mt-[100px]">
          {hero.heading}
        </Heading>
        <p className="t-body-sm mt-[24px] max-w-[400px]">{hero.body}</p>
        <div className="mt-[54px] flex gap-[15px]">
          {hero.ctas.map((key) => {
            const cta = ctas[key];
            return (
              <Button key={key} href={cta.href} size="hero">
                {cta.label}
              </Button>
            );
          })}
        </div>
      </div>

      <MediaFrame image={hero.image} priority sizes="523px" />
    </Container>
  </section>
);
