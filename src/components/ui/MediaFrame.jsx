import Image from 'next/image';
import { cx } from '@/lib/cx';

export const MediaFrame = ({
  image,
  priority = false,
  sizes = '100vw',
  aspect,
  className,
  radius = 'rounded-2xl',
}) => (
  <div
    className={cx('relative overflow-hidden', radius, className)}
    style={{ aspectRatio: aspect ?? `${image.width} / ${image.height}` }}
  >
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      priority={priority}
      sizes={sizes}
      className="h-full w-full object-cover"
    />
  </div>
);
