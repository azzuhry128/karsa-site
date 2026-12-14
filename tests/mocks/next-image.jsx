/* eslint-disable @next/next/no-img-element -- test double for next/image */
const Image = ({ src, alt, width, height, priority, sizes, className }) => (
  <img
    src={src}
    alt={alt}
    width={width}
    height={height}
    data-priority={priority ? 'true' : 'false'}
    data-sizes={sizes}
    className={className}
  />
);

export default Image;
