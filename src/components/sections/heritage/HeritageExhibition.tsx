import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { exhibitionPlaces } from './exhibitionData';
import {
  getReducedMotionPreference,
  resolveInitialExhibitIndex,
  runExhibitTransition,
} from './exhibitionState';
import ExhibitionIndex from './ExhibitionIndex';
import GalleryHistory from './GalleryHistory';
import GalleryKapampangan from './GalleryKapampangan';
import GalleryPlaces from './GalleryPlaces';
import { useExhibitionReveal } from './useExhibitionReveal';

export interface HeritageExhibitionProps {
  initialExhibitIndex?: number;
  initialViewMode?: 'stage' | 'all';
}

function getHashExhibitIndex(hash: string): number | null {
  const id = hash.replace(/^#/, '');
  if (!id) return null;
  const index = exhibitionPlaces.findIndex(place => place.id === id);
  return index >= 0 ? index : null;
}

export default function HeritageExhibition({
  initialExhibitIndex,
  initialViewMode,
}: HeritageExhibitionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeExhibitIndex, setActiveExhibitIndex] = useState(() => {
    if (typeof initialExhibitIndex === 'number') return initialExhibitIndex;
    if (typeof window === 'undefined') return 0;
    return resolveInitialExhibitIndex(window.location.hash, exhibitionPlaces);
  });
  const [viewMode, setViewMode] = useState<'stage' | 'all'>(
    initialViewMode ?? (typeof window === 'undefined' ? 'all' : 'stage')
  );
  const [focusRequestCount, setFocusRequestCount] = useState(0);

  useExhibitionReveal(rootRef);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncFromHash = () => {
      const hashIndex = getHashExhibitIndex(window.location.hash);
      if (hashIndex === null) return;
      setActiveExhibitIndex(hashIndex);
      setViewMode('stage');
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
    };
  }, []);

  const selectExhibit = (
    index: number,
    requestFocus = false,
    useTransition = true
  ) => {
    const prefersReducedMotion =
      typeof window !== 'undefined' && getReducedMotionPreference(window);
    const doc = typeof document !== 'undefined' ? document : undefined;
    const canTransition =
      useTransition &&
      !prefersReducedMotion &&
      typeof doc?.startViewTransition === 'function';

    const applyUpdate = () => {
      setViewMode('stage');
      setActiveExhibitIndex(index);
      if (requestFocus) {
        setFocusRequestCount(count => count + 1);
      }
    };

    if (!canTransition) {
      applyUpdate();
      return;
    }

    runExhibitTransition(
      () => flushSync(applyUpdate),
      prefersReducedMotion,
      doc
    );
  };

  const handleIndexSelect = (index: number) => {
    selectExhibit(index, true, false);
    if (typeof document !== 'undefined') {
      const prefersReducedMotion =
        typeof window !== 'undefined' && getReducedMotionPreference(window);
      document.getElementById('heritage')?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <div ref={rootRef} data-mode="exhibition">
      <ExhibitionIndex
        places={exhibitionPlaces}
        activeExhibitIndex={activeExhibitIndex}
        onSelectExhibit={handleIndexSelect}
      />
      <GalleryHistory />
      <GalleryPlaces
        places={exhibitionPlaces}
        activeIndex={activeExhibitIndex}
        viewMode={viewMode}
        focusRequestCount={focusRequestCount}
        onSelectIndex={(index, requestFocus) =>
          selectExhibit(index, requestFocus, true)
        }
        onToggleViewMode={() =>
          setViewMode(current => (current === 'stage' ? 'all' : 'stage'))
        }
      />
      <GalleryKapampangan />
    </div>
  );
}
