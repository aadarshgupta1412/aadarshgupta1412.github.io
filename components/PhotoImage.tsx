import type { Photo } from '@/content/photos';

type Props = { photo: Photo; sizes: string; className?: string; eager?: boolean };

/** Widths written by scripts/optimize-images.mjs. */
const WIDTHS = [640, 1080, 1600] as const;

export const photoUrl = (id: string, width: (typeof WIDTHS)[number]) => `/images/photography/${id}-${width}.webp`;

/** Lets the browser pick the smallest file that looks sharp, and reserves the right space before it loads. */
export function PhotoImage({ photo, sizes, className, eager = false }: Props) {
  return (
    <img
      src={photoUrl(photo.id, 640)}
      srcSet={WIDTHS.map((width) => `${photoUrl(photo.id, width)} ${width}w`).join(', ')}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
      style={{ backgroundColor: photo.tint }}
    />
  );
}
