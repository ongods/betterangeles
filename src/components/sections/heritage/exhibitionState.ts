export type ExhibitDirection = 'prev' | 'next';
export type ExhibitKeyAction = ExhibitDirection | 'first' | 'last';

export function getNextExhibitIndex(
  current: number,
  direction: ExhibitDirection,
  total: number
): number {
  if (total <= 0) return 0;
  const clamped = Math.max(0, Math.min(current, total - 1));
  if (direction === 'prev') {
    return Math.max(0, clamped - 1);
  }
  return Math.min(total - 1, clamped + 1);
}

export function resolveExhibitKeyAction(
  key: string,
  options?: {
    altKey?: boolean;
    ctrlKey?: boolean;
    metaKey?: boolean;
    isEditableTarget?: boolean;
  }
): ExhibitKeyAction | null {
  if (
    options?.altKey ||
    options?.ctrlKey ||
    options?.metaKey ||
    options?.isEditableTarget
  ) {
    return null;
  }
  switch (key) {
    case 'ArrowLeft':
      return 'prev';
    case 'ArrowRight':
      return 'next';
    case 'Home':
      return 'first';
    case 'End':
      return 'last';
    default:
      return null;
  }
}

export function formatExhibitAnnouncement(
  index: number,
  total: number,
  name: string
): string {
  return `Exhibit ${index + 1} of ${total}: ${name}`;
}

export function resolveInitialExhibitIndex(
  hash: string,
  places: readonly { id: string }[]
): number {
  const targetId = hash.replace(/^#/, '');
  if (!targetId) return 0;
  const index = places.findIndex(place => place.id === targetId);
  return index >= 0 ? index : 0;
}

export function getReducedMotionPreference(win?: {
  matchMedia?: (query: string) => { matches: boolean };
}): boolean {
  if (!win?.matchMedia) return false;
  return win.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function shouldAnimateExhibition(
  prefersReducedMotion: boolean,
  hasIntersectionObserver: boolean,
  hasViewTransition: boolean
): { animateReveal: boolean; useViewTransition: boolean } {
  if (prefersReducedMotion) {
    return { animateReveal: false, useViewTransition: false };
  }
  return {
    animateReveal: hasIntersectionObserver,
    useViewTransition: hasViewTransition,
  };
}

export function runExhibitTransition(
  update: () => void,
  prefersReducedMotion: boolean,
  doc?: { startViewTransition?: (cb: () => void) => unknown }
): void {
  if (prefersReducedMotion || typeof doc?.startViewTransition !== 'function') {
    update();
    return;
  }
  try {
    doc.startViewTransition(update);
  } catch {
    update();
  }
}

export function isSafeImageSrc(src: string): boolean {
  const trimmed = src.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  return /^https?:\/\//i.test(trimmed);
}
