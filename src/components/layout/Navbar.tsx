import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Landmark, Menu, Search, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { mainNavigation, currentSection } from '../../data/navigation';
import { site } from '../../data/site';

const phtFormatter = new Intl.DateTimeFormat('en-PH', {
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: 'Asia/Manila',
});

function formatPhtTime(date: Date): string {
  return `${phtFormatter.format(date)} PHT`;
}

const focusableSelector =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [phtTime, setPhtTime] = useState(() => formatPhtTime(new Date()));
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const active = currentSection(pathname);

  useEffect(() => {
    let intervalId: number | undefined;
    const now = new Date();
    const delayToNextMinute = Math.max(
      (60 - now.getSeconds()) * 1000 - now.getMilliseconds(),
      1000
    );
    const timeoutId = window.setTimeout(() => {
      setPhtTime(formatPhtTime(new Date()));
      intervalId = window.setInterval(() => {
        setPhtTime(formatPhtTime(new Date()));
      }, 60_000);
    }, delayToNextMinute);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const getFocusables = () =>
      Array.from(
        nav.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? []
      );

    getFocusables()[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        toggle.current?.focus();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusables = getFocusables();
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (!nav.current?.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia('(min-width: 80rem)');
    const handleResize = () => {
      if (desktop.matches) setOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', handleResize);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', handleResize);
    };
  }, [open]);

  const links = mainNavigation.map(item => (
    <Link
      key={item.href}
      to={item.href}
      onClick={() => setOpen(false)}
      aria-current={
        pathname === item.href
          ? 'page'
          : active === item
            ? 'location'
            : undefined
      }
      className="civic-nav-link"
    >
      {item.label}
    </Link>
  ));

  return (
    <>
      <a href="#page-content" className="skip-link">
        Skip to main content
      </a>
      <div className="bg-obsidian text-gray-200">
        <div className="civic-container flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 text-xs">
          <span>
            BetterAngeles · Independent community guide to Angeles City,
            Pampanga
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <time className="font-mono tabular-nums whitespace-nowrap text-gray-200">
              {phtTime}
            </time>
            <a
              href={site.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-[2px] text-paper underline decoration-paper/50 underline-offset-[0.2em] transition-colors duration-150 hover:decoration-paper"
            >
              angelescity.gov.ph
              <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-rule bg-paper text-ink">
        <div className="civic-container flex min-h-16 items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 rounded-[2px] text-ink no-underline"
            onClick={() => setOpen(false)}
          >
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-[2px] bg-brand-500 text-paper">
              <Landmark className="size-5" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-bold tracking-[-0.015em] text-ink">
              {site.name}
            </span>
          </Link>
          <nav
            aria-label="Main navigation"
            className="hidden items-stretch self-stretch xl:flex"
          >
            {links}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              aria-label="Search service guides"
              to="/services#service-query"
              onClick={() => setOpen(false)}
              className="inline-flex size-11 items-center justify-center rounded-[2px] border border-control-border bg-paper text-ink no-underline transition-colors duration-150 hover:border-ink hover:bg-paper-subtle"
            >
              <Search className="size-5" aria-hidden="true" />
            </Link>
            <button
              ref={toggle}
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(prev => !prev)}
              className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-[2px] border border-control-border bg-paper px-3 text-sm font-semibold text-ink transition-colors duration-150 hover:border-ink hover:bg-paper-subtle xl:hidden"
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
              <span>{open ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
        {open && (
          <>
            <div
              className="absolute inset-x-0 top-full h-[100dvh] bg-obsidian/40 xl:hidden"
              aria-hidden="true"
              onClick={() => {
                setOpen(false);
                toggle.current?.focus();
              }}
            />
            <nav
              id="mobile-navigation"
              ref={nav}
              aria-label="Mobile navigation"
              className="absolute inset-x-0 top-full max-h-[75dvh] overflow-auto rounded-b-[2px] border-t border-b border-ink bg-paper py-2 shadow-overlay xl:hidden"
            >
              <div className="civic-container grid">{links}</div>
            </nav>
          </>
        )}
      </header>
      {active?.children && (
        <nav
          aria-label={`${active.label} sections`}
          className="border-b border-rule bg-paper-tint"
        >
          <div className="civic-container flex flex-wrap gap-x-6">
            {active.children.map(child => (
              <Link
                key={child.href}
                to={child.href}
                aria-current={pathname === child.href ? 'page' : undefined}
                className="inline-flex min-h-11 items-center border-b-2 border-transparent text-sm font-medium text-ink-body no-underline transition-colors duration-150 hover:text-ink aria-[current=page]:border-brand-500 aria-[current=page]:font-semibold aria-[current=page]:text-ink"
              >
                {child.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}
