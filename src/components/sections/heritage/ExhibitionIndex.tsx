import { ArrowDownRight } from 'lucide-react';
import { cn } from '../../../lib/utils';
import type { ExhibitionPlace } from './exhibitionData';
import TricolourAccent from './TricolourAccent';

export interface ExhibitionIndexProps {
  places: readonly ExhibitionPlace[];
  activeExhibitIndex: number;
  onSelectExhibit: (index: number) => void;
}

const galleryLinks = [
  {
    href: '#history',
    eyebrow: 'Gallery I',
    label: 'Historical milestones',
  },
  {
    href: '#heritage',
    eyebrow: 'Gallery II',
    label: 'Heritage places',
  },
  {
    href: '#kapampangan-heritage',
    eyebrow: 'Gallery III',
    label: 'Kapampangan heritage',
  },
] as const;

export default function ExhibitionIndex({
  places,
  activeExhibitIndex,
  onSelectExhibit,
}: ExhibitionIndexProps) {
  return (
    <div className="border-y border-heritage-rule bg-heritage-cream py-8 text-heritage-umber-body md:py-10">
      <div className="civic-container">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-heritage-rule pb-6">
          <div>
            <p className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-heritage-umber-muted">
              Heritage exhibition · Three galleries
            </p>
            <p className="max-w-[65ch] text-sm leading-relaxed text-heritage-umber-body">
              Explore Angeles City’s documented buildings, museums, and
              Kapampangan heritage in three rooms, or jump directly to any
              exhibit below.
            </p>
          </div>
          <a
            href="#after-exhibition"
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-[2px] border border-heritage-control bg-heritage-cream px-4 py-2 text-sm font-semibold text-heritage-umber no-underline transition-colors duration-150 hover:border-heritage-umber hover:bg-paper"
          >
            Skip the exhibition
            <ArrowDownRight className="size-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <nav aria-label="Heritage exhibition index" className="pt-6">
          <div className="grid gap-px border border-heritage-rule bg-heritage-rule md:grid-cols-3">
            {galleryLinks.map(gallery => (
              <a
                key={gallery.href}
                href={gallery.href}
                className="flex min-h-11 flex-col justify-center bg-heritage-cream px-4 py-3 text-heritage-umber no-underline transition-colors duration-150 hover:bg-paper"
              >
                <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-heritage-umber-muted">
                  {gallery.eyebrow}
                </span>
                <span className="mt-0.5 font-display text-base font-semibold">
                  {gallery.label}
                </span>
              </a>
            ))}
          </div>

          <div className="mt-4">
            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-heritage-umber-muted">
              Gallery II exhibits · Jump directly
            </p>
            <ol className="grid gap-px border border-heritage-rule bg-heritage-rule sm:grid-cols-2 lg:grid-cols-3">
              {places.map((place, index) => {
                const isActive = index === activeExhibitIndex;
                return (
                  <li key={place.id} className="bg-heritage-cream">
                    <a
                      href={`#${place.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={event => {
                        event.preventDefault();
                        onSelectExhibit(index);
                      }}
                      className={cn(
                        'flex min-h-11 items-center gap-3 px-4 py-2.5 text-sm no-underline transition-colors duration-150 hover:bg-paper',
                        isActive
                          ? 'bg-paper font-semibold text-heritage-umber'
                          : 'text-heritage-umber-body'
                      )}
                    >
                      {isActive && <TricolourAccent variant="tick" />}
                      <span className="font-mono text-xs tabular-nums text-heritage-umber-muted">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0">{place.name}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        </nav>
      </div>
    </div>
  );
}
