import { useEffect, useState, type RefObject } from 'react';
import {
  getReducedMotionPreference,
  shouldAnimateExhibition,
} from './exhibitionState';

export function useExhibitionReveal(
  containerRef: RefObject<HTMLElement | null>
): void {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const { animateReveal } = shouldAnimateExhibition(
      getReducedMotionPreference(window),
      typeof window.IntersectionObserver === 'function',
      false
    );
    if (!animateReveal) return;

    const targets = Array.from(
      container.querySelectorAll<HTMLElement>('[data-exhibition-reveal]')
    );
    const pending: HTMLElement[] = [];

    for (const target of targets) {
      const rect = target.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        target.setAttribute('data-reveal', 'pending');
        pending.push(target);
      } else {
        target.setAttribute('data-reveal', 'visible');
      }
    }

    if (pending.length === 0) return;

    const observer = new window.IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute('data-reveal', 'visible');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );

    for (const target of pending) {
      observer.observe(target);
    }

    return () => {
      observer.disconnect();
    };
  }, [containerRef]);
}

export function useActiveMilestone(
  ids: readonly string[]
): [string, (id: string) => void] {
  const [activeId, setActiveId] = useState(ids[0] ?? '');

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.IntersectionObserver !== 'function' ||
      ids.length === 0
    ) {
      return;
    }

    const elements = ids
      .map(id => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) return;

    const observer = new window.IntersectionObserver(
      entries => {
        const visible = entries.find(entry => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0 }
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
    };
  }, [ids]);

  return [activeId, setActiveId];
}
