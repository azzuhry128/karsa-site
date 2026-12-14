import { cx } from '@/lib/cx';

const widths = {
  default: 'max-w-[1112px]',
  wide: 'max-w-[1256px]',
};

export const Container = ({ children, className, width = 'default' }) => (
  <div className={cx('mx-auto w-full px-6', widths[width], className)}>{children}</div>
);
