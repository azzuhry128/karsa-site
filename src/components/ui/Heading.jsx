import { cx } from '@/lib/cx';

const sizes = {
  xl: 't-display-xl',
  md: 't-display-md',
  sans: 't-heading-sans',
};

export const Heading = ({ as: Tag = 'h2', size = 'md', children, className, style }) => (
  <Tag className={cx(sizes[size], 'text-karsa-black', className)} style={style}>
    {children}
  </Tag>
);
