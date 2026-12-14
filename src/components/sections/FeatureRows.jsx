import { features } from '@/content/landing';
import { ctas } from '@/content/links';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Button } from '@/components/ui/Button';

const FeatureRow = ({ row }) => {
  const cta = ctas[row.cta];

  return (
    <section id={row.id} className="scroll-mt-[176px]">
      <Container>
        <SectionHeader
          eyebrow={features.eyebrow}
          heading={features.heading}
          headingSize="xl"
          eyebrowGap={20}
          headingGap={0}
        />

        <div className="mt-[76px] grid grid-cols-1 items-start gap-8 desk:grid-cols-[568px_467px] desk:justify-between">
          <MediaFrame image={row.image} sizes="568px" />
          <div>
            <p className="t-eyebrow text-karsa-black">{row.label}</p>
            <h3
              className="t-display-xl mt-[9px] max-w-[467px] text-karsa-black"
              style={{ lineHeight: '64px' }}
            >
              {row.heading}
            </h3>
            <p className="t-body mt-[29px] min-h-[80px] max-w-[461px]">{row.body}</p>
            <div className="mt-[22px] flex justify-end">
              <Button href={cta.href} size="sm">
                {cta.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export const FeatureRows = () => (
  <>
    {features.rows.map((row, index) => (
      <div key={row.id} className={index === 0 ? 'pt-[146px]' : 'pt-[192px]'}>
        <FeatureRow row={row} />
      </div>
    ))}
  </>
);
