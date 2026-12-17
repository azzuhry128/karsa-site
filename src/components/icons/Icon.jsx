import { cx } from '@/lib/cx';

const glyphs = {
  cube: (
    <>
      <path d="M12 3.2 20.2 7.6v8.8L12 20.8 3.8 16.4V7.6L12 3.2Z" />
      <path d="M3.9 7.6 12 12l8.1-4.4M12 12v8.7" />
    </>
  ),
  cup: (
    <>
      <path d="M5 8h11v7a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8Z" />
      <path d="M16 9.5h1.8a2.7 2.7 0 0 1 0 5.4H16" />
      <path d="M4 22h13" />
    </>
  ),
  phone: (
    <>
      <path d="M8.4 3.4 11 8.2l-2 1.9a12.4 12.4 0 0 0 5 5l1.9-2 4.8 2.6-1 3.7a2 2 0 0 1-2 1.4A17.6 17.6 0 0 1 3.4 6.4a2 2 0 0 1 1.4-2l3.6-1Z" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h2.2l2.4 11.2a1.6 1.6 0 0 0 1.6 1.3h8.3a1.6 1.6 0 0 0 1.6-1.2L21 7.5H6" />
      <circle cx="9.5" cy="20" r="1.4" />
      <circle cx="17.5" cy="20" r="1.4" />
    </>
  ),
  construction: (
    <>
      <path d="M12 3.6 21 20H3L12 3.6Z" />
      <path d="M12 9.5v5" />
      <circle cx="12" cy="17.5" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  home: (
    <>
      <path d="m3 10.5 9-7 9 7" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-6h4v6" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="m18 6-12 12" />
    </>
  ),
};

export const Icon = ({ name, className, title }) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    role={title ? 'img' : undefined}
    aria-hidden={title ? undefined : true}
    className={cx('shrink-0', className)}
  >
    {title ? <title>{title}</title> : null}
    {glyphs[name]}
  </svg>
);
