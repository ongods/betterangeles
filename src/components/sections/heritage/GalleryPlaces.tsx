import { useEffect, useRef, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight, LayoutGrid } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../../lib/utils';
import { Heading } from '../../ui/Heading';
import Section from '../../ui/Section';
import type { ExhibitionPlace } from './exhibitionData';
import {
  formatExhibitAnnouncement,
  getNextExhibitIndex,
  getReducedMotionPreference,
  resolveExhibitKeyAction,
} from './exhibitionState';
import ExhibitFrame from './ExhibitFrame';
import ExhibitPlacard from './ExhibitPlacard';
import TricolourAccent from './TricolourAccent';

export interface GalleryPlacesProps {
  places: readonly ExhibitionPlace[];
  activeIndex: number;
  viewMode: 'stage' | 'all';
  focusRequestCount: number;
  onSelectIndex: (index: number, requestFocus?: boolean) => void;
  onToggleViewMode: () => void;
}

export default function GalleryPlaces({
  places,
  activeIndex,
  viewMode,
  focusRequestCount,
  onSelectIndex,
  onToggleViewMode,
}: GalleryPlacesProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const activePlace = places[activeIndex] ?? places[0];

  useEffect(() => {
    if (focusRequestCount === 0 || viewMode !== 'stage') return;
    const heading = headingRef.current;
    if (!heading) return;

    if (typeof window !== 'undefined') {
      const rect = heading.getBoundingClientRect();
      if (rect.top < 112 || rect.bottom > window.innerHeight) {
        heading.scrollIntoView({
          block: 'nearest',
          behavior: getReducedMotionPreference(window) ? 'auto' : 'smooth',
        });
      }
    }
    heading.focus({ preventScroll: true });
  }, [focusRequestCount, viewMode]);

  const handleStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (viewMode !== 'stage') return;
    const target = event.target;
    const isEditableTarget =
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT');

    const action = resolveExhibitKeyAction(event.key, {
      altKey: event.altKey,
      ctrlKey: event.ctrlKey,
      metaKey: event.metaKey,
      isEditableTarget,
    });

    if (!action) return;
    event.preventDefault();

    if (action === 'first') {
      onSelectIndex(0, true);
      return;
    }
    if (action === 'last') {
      onSelectIndex(places.length - 1, true);
      return;
    }
    const nextIndex = getNextExhibitIndex(activeIndex, action, places.length);
    if (nextIndex !== activeIndex) {
      onSelectIndex(nextIndex, true);
    }
  };

  if (!activePlace) return null;

  return (
    <div>
      <TricolourAccent variant="rule" separator="top" />
      <Section
        id="heritage"
        className="bg-heritage-cream py-14 text-heritage-umber-body md:py-20"
      >
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-heritage-umber-muted">
          Gallery II · Documented sites
        </p>
        <Heading
          level={2}
          className="mb-6 text-[2rem] leading-[1.08] tracking-[-0.025em] text-heritage-umber md:text-[3rem]"
        >
          Heritage places
        </Heading>

        <div className="notice notice-caution mb-8 max-w-[65ch] p-4 text-sm">
          <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em]">
            Unconfirmed visitor details
          </p>
          <p>
            These selected records introduce local history. Visitor hours, fees,
            and accessibility have not been confirmed; check with the venue
            before visiting.
          </p>
        </div>

        <div
          role="region"
          aria-label="Heritage places exhibits"
          onKeyDown={handleStageKeyDown}
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-y border-heritage-rule py-4">
            <div className="flex flex-wrap items-center gap-3">
              {viewMode === 'stage' && (
                <>
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => {
                      const nextIndex = getNextExhibitIndex(
                        activeIndex,
                        'prev',
                        places.length
                      );
                      onSelectIndex(nextIndex, nextIndex === 0);
                    }}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] border border-heritage-control bg-heritage-cream px-4 py-2 text-sm font-semibold text-heritage-umber transition-colors duration-150 hover:border-heritage-umber hover:bg-paper disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={activeIndex === places.length - 1}
                    onClick={() => {
                      const nextIndex = getNextExhibitIndex(
                        activeIndex,
                        'next',
                        places.length
                      );
                      onSelectIndex(nextIndex, nextIndex === places.length - 1);
                    }}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] border border-heritage-control bg-heritage-cream px-4 py-2 text-sm font-semibold text-heritage-umber transition-colors duration-150 hover:border-heritage-umber hover:bg-paper disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Next
                    <ArrowRight
                      className="size-4 shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                </>
              )}
              <p
                role="status"
                aria-live="polite"
                className="font-mono text-xs font-medium uppercase tracking-[0.08em] tabular-nums text-heritage-umber-muted"
              >
                {viewMode === 'stage'
                  ? formatExhibitAnnouncement(
                      activeIndex,
                      places.length,
                      activePlace.name
                    )
                  : `Showing all ${places.length} exhibits in reading order`}
              </p>
            </div>

            <button
              type="button"
              aria-pressed={viewMode === 'all'}
              onClick={onToggleViewMode}
              className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-heritage-control bg-heritage-cream px-4 py-2 text-sm font-semibold text-heritage-umber transition-colors duration-150 hover:border-heritage-umber hover:bg-paper"
            >
              <LayoutGrid className="size-4 shrink-0" aria-hidden="true" />
              {viewMode === 'stage'
                ? `View all ${places.length} exhibits`
                : 'Single exhibit view'}
            </button>
          </div>

          {viewMode === 'stage' ? (
            <>
              <article
                key={activePlace.id}
                id={activePlace.id}
                className="exhibition-stage-enter grid items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10"
              >
                <ExhibitFrame
                  label={activePlace.name}
                  aspect="4/3"
                  surface="cream"
                  image={activePlace.image}
                />
                <ExhibitPlacard
                  place={activePlace}
                  index={activeIndex}
                  total={places.length}
                  headingRef={headingRef}
                />
              </article>

              <nav aria-label="Heritage exhibits index" className="mt-8">
                <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-heritage-umber-muted">
                  All exhibits · Use arrow keys or select an exhibit
                </p>
                <ol className="grid gap-px border border-heritage-rule bg-heritage-rule sm:grid-cols-2 lg:grid-cols-3">
                  {places.map((place, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <li key={place.id} className="bg-heritage-cream">
                        <button
                          type="button"
                          aria-current={isActive ? 'true' : undefined}
                          onClick={() => onSelectIndex(index, true)}
                          className={cn(
                            'flex min-h-11 w-full items-center gap-3 rounded-[2px] px-4 py-3 text-left text-sm transition-colors duration-150 hover:bg-paper',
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
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </>
          ) : (
            <ol className="space-y-10">
              {places.map((place, index) => (
                <li
                  key={place.id}
                  id={place.id}
                  className="grid items-start gap-8 border-b border-heritage-rule pb-10 last:border-b-0 last:pb-0 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10"
                >
                  <ExhibitFrame
                    label={place.name}
                    aspect="4/3"
                    surface="cream"
                    image={place.image}
                  />
                  <ExhibitPlacard
                    place={place}
                    index={index}
                    total={places.length}
                  />
                </li>
              ))}
            </ol>
          )}
        </div>

        <Link
          to="/culture"
          className="mt-8 inline-flex min-h-11 items-center gap-1.5 rounded-[2px] text-sm font-semibold text-brand-600 no-underline transition-colors duration-150 hover:text-brand-700 hover:underline"
        >
          See current events and city updates
          <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </Link>
      </Section>
    </div>
  );
}
