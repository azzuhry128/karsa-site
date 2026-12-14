import { cx } from '@/lib/cx';
import { site } from '@/content/site';

const sizes = {
  sm: 'h-9 px-[35px]',
  hero: 'h-[38px] px-[35px]',
  lg: 'h-12 min-w-[230px] px-8',
};

const variants = {
  primary: 'bg-karsa-primary text-karsa-text hover:bg-karsa-green',
  ghost: 'bg-transparent text-karsa-black hover:bg-karsa-watermark',
};

export const Button = ({
  href,
  size = 'sm',
  variant = 'primary',
  external = false,
  children,
  className,
}) => (
  <a
    href={href}
    className={cx(
      't-button inline-flex items-center justify-center gap-[10px] rounded-[10px] transition-colors duration-150',
      sizes[size],
      variants[variant],
      className,
    )}
    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
  >
    {children}
    {external ? <span className="sr-only"> {site.externalHint}</span> : null}
  </a>
);
