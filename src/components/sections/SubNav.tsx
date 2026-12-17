import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';

export interface SubNavItem {
  label: string;
  href: string;
}

export interface SubNavProps {
  items: SubNavItem[];
  label: string;
}

const topLevelRoutes = new Set(['/', '/services', '/government', '/contact']);

function isItemActive(pathname: string, href: string): boolean {
  if (pathname === href) return true;
  if (topLevelRoutes.has(href)) return false;
  return pathname.startsWith(`${href}/`);
}

export default function SubNav({ items, label }: SubNavProps) {
  const { pathname } = useLocation();
  const listRef = useRef<HTMLUListElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const activeEl = el.querySelector<HTMLElement>('[aria-current="page"]');
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    }
    updateScrollState();

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateScrollState)
        : null;
    observer?.observe(el);
    window.addEventListener('resize', updateScrollState);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateScrollState);
    };
  }, [pathname, items, updateScrollState]);

  const scrollByDirection = (direction: -1 | 1) => {
    const el = listRef.current;
    if (!el || typeof el.scrollBy !== 'function') return;
    el.scrollBy({
      left: direction * Math.max(200, Math.round(el.clientWidth * 0.6)),
      behavior: 'smooth',
    });
  };

  return (
    <nav
      aria-label={label}
      className="subnav-rail border-b border-rule bg-paper-tint"
    >
      <div className="civic-container flex items-stretch">
        {canScrollLeft && (
          <button
            type="button"
            aria-label={`Scroll ${label.toLowerCase()} left`}
            onClick={() => scrollByDirection(-1)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border-r border-rule bg-paper-tint text-ink transition-colors duration-150 hover:bg-paper"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
        )}
        <ul
          ref={listRef}
          onScroll={updateScrollState}
          className="subnav-list -mb-px flex min-w-0 flex-1 items-center gap-1 overflow-x-auto"
        >
          {items.map(item => {
            const active = isItemActive(pathname, item.href);
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  to={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'inline-flex min-h-11 items-center whitespace-nowrap border-b-2 px-3 py-2 text-sm no-underline transition-colors duration-150',
                    active
                      ? 'border-brand-500 font-semibold text-ink'
                      : 'border-transparent font-medium text-ink-body hover:border-rule-strong hover:text-ink'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        {canScrollRight && (
          <button
            type="button"
            aria-label={`Scroll ${label.toLowerCase()} right`}
            onClick={() => scrollByDirection(1)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border-l border-rule bg-paper-tint text-ink transition-colors duration-150 hover:bg-paper"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </nav>
  );
}
