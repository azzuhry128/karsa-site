import { cx } from '@/lib/cx';

export const Eyebrow = ({ children, className }) => (
  <p className={cx('t-eyebrow text-karsa-black', className)}>{children}</p>
);
