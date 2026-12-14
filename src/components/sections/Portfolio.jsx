import { portfolio } from '@/content/landing';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MediaFrame } from '@/components/ui/MediaFrame';

export const Portfolio = () => (
  <section id="portofolio" className="scroll-mt-[176px] pt-[193px]">
    <Container>
      <SectionHeader
        eyebrow={portfolio.eyebrow}
        heading={portfolio.heading}
        headingSize="xl"
        eyebrowGap={20}
        headingGap={38}
        lede={portfolio.lede}
        ledeClassName="max-w-[460px]"
      />

      <div className="mt-[33px] grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.tiles.map((tile, index) => (
          <MediaFrame key={`${tile.src}-${index}`} image={tile} sizes="338px" aspect="338 / 257" />
        ))}
      </div>
    </Container>
  </section>
);
