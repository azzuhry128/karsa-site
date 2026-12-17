import { features } from '@/content/landing';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MediaFrame } from '@/components/ui/MediaFrame';

const FeatureRow = ({ row }) => (
  <section id={row.id} className="scroll-mt-[176px]">
    <Container>
      <div className="mt-[76px] grid grid-cols-1 items-start gap-8 desk:grid-cols-[568px_467px] desk:justify-between">
        <div className="order-1 max-[400px]:order-2">
          <MediaFrame image={row.image} sizes="568px" />
        </div>
        <div className="order-2 max-[400px]:order-1">
          <p className="t-eyebrow text-karsa-black">{row.label}</p>
          <h3
            className="t-display-xl mt-[9px] max-w-[467px] text-karsa-black"
            style={{ lineHeight: '64px' }}
          >
            {row.heading}
          </h3>
          <p className="t-body mt-[29px] max-w-[461px]">{row.body}</p>
        </div>
      </div>
    </Container>
  </section>
);

export const FeatureRows = () => (
  <>
    <div className="pt-[146px]">
      <Container>
        <SectionHeader
          eyebrow={features.eyebrow}
          heading={features.heading}
          headingSize="xl"
          eyebrowGap={20}
          headingGap={0}
        />
      </Container>
    </div>
    {features.rows.map((row, index) => (
      <div key={row.id} className={index === 0 ? '' : 'pt-[192px]'}>
        <FeatureRow row={row} />
      </div>
    ))}
  </>
);
