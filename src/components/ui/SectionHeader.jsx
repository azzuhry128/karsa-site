import { cx } from '@/lib/cx';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';

export const SectionHeader = ({
  eyebrow,
  heading,
  headingSize = 'md',
  lede,
  align = 'left',
  eyebrowGap = 18,
  headingGap = 18,
  className,
  ledeClassName,
}) => (
  <div className={cx(align === 'center' ? 'text-center' : 'text-left', className)}>
    {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
    <Heading size={headingSize} style={{ marginTop: eyebrow ? `${eyebrowGap}px` : 0 }}>
      {heading}
    </Heading>
    {lede ? (
      <p className={cx('t-body', ledeClassName)} style={{ marginTop: `${headingGap}px` }}>
        {lede}
      </p>
    ) : null}
  </div>
);
