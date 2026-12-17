import { cn } from '../../../lib/utils';
import type { ExhibitImage } from './exhibitionData';
import { isSafeImageSrc } from './exhibitionState';

export interface ExhibitFrameProps {
  label: string;
  aspect?: '4/3' | '3/2' | '16/9';
  surface?: 'cream' | 'umber';
  image?: ExhibitImage;
  priority?: boolean;
  className?: string;
}

const aspectClasses = {
  '4/3': 'aspect-[4/3]',
  '3/2': 'aspect-[3/2]',
  '16/9': 'aspect-video',
} as const;

const surfaceClasses = {
  cream: {
    outer: 'border-heritage-umber-body bg-heritage-cream',
    inner: 'border-heritage-rule bg-heritage-cream',
    muted: 'text-heritage-umber-muted',
  },
  umber: {
    outer: 'border-heritage-cream-muted bg-heritage-umber',
    inner: 'border-heritage-umber-muted bg-heritage-umber',
    muted: 'text-heritage-cream-muted',
  },
} as const;

export default function ExhibitFrame({
  label,
  aspect = '4/3',
  surface = 'cream',
  image,
  priority = false,
  className,
}: ExhibitFrameProps) {
  const palette = surfaceClasses[surface];
  const validImage = image && isSafeImageSrc(image.src) ? image : undefined;

  const frameBody = (
    <div
      className={cn(
        'rounded-none border p-3 md:p-4',
        palette.outer,
        !validImage && className
      )}
    >
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-none border',
          aspectClasses[aspect],
          palette.inner
        )}
      >
        {validImage ? (
          <img
            src={validImage.src}
            alt={validImage.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`Image placeholder: ${label}`}
            className={cn(
              'flex h-full w-full items-center justify-center p-4 text-center font-mono text-xs font-medium uppercase tracking-[0.08em]',
              palette.muted
            )}
          >
            <span>IMAGE PENDING · SOURCE TO BE CONFIRMED</span>
          </div>
        )}
      </div>
    </div>
  );

  if (!validImage) {
    return frameBody;
  }

  return (
    <figure className={cn('m-0', className)}>
      {frameBody}
      <figcaption
        className={cn(
          'mt-2 font-mono text-xs tracking-[0.04em]',
          palette.muted
        )}
      >
        {validImage.credit} · {validImage.licence}
      </figcaption>
    </figure>
  );
}
