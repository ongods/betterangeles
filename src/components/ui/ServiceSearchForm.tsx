import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { searchServices } from '../../data/serviceCatalog';
import { useServiceCatalog } from '../../hooks/useServiceCatalog';

export interface ServiceSearchFormProps {
  submitVariant?: 'primary' | 'obsidian';
  inputId?: string;
}

export default function ServiceSearchForm({
  submitVariant = 'primary',
  inputId = 'home-service-query',
}: ServiceSearchFormProps) {
  const [query, setQuery] = useState('');
  const [dismissed, setDismissed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { entries, error } = useServiceCatalog();
  const navigate = useNavigate();
  const term = query.trim();
  const href = term
    ? '/services?' + new URLSearchParams({ q: term }).toString()
    : '/services';
  const matches = term && entries ? searchServices(entries, term) : [];
  const submitClass =
    submitVariant === 'obsidian'
      ? 'inline-flex h-12 shrink-0 items-center justify-center rounded-[2px] border border-transparent bg-obsidian px-6 text-base font-semibold text-paper transition-colors duration-150 hover:bg-ink'
      : 'action-button action-button-lg shrink-0';

  return (
    <form
      action="/services"
      method="get"
      role="search"
      className="mt-6"
      onKeyDown={event => {
        if (event.key === 'Escape' && term && !dismissed) {
          event.preventDefault();
          setDismissed(true);
          inputRef.current?.focus();
        }
      }}
      onSubmit={event => {
        event.preventDefault();
        setDismissed(true);
        Promise.resolve(navigate(href)).catch(() =>
          window.location.assign(href)
        );
      }}
    >
      <label htmlFor={inputId} className="mb-2 block text-sm font-semibold">
        Search service guides
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-ink-muted"
          />
          <input
            ref={inputRef}
            id={inputId}
            name="q"
            type="search"
            value={query}
            onChange={event => {
              setQuery(event.target.value);
              setDismissed(false);
            }}
            placeholder="Permit, health ID, cedula…"
            className="h-12 w-full rounded-[2px] border border-control-border bg-paper pl-11 pr-4 text-base text-ink placeholder:text-ink-muted"
          />
          {term && !dismissed && (
            <div className="absolute inset-x-0 top-full z-30 mt-1.5 rounded-[2px] border border-ink bg-paper text-ink shadow-overlay">
              {matches.slice(0, 4).map(entry => (
                <Link
                  key={entry.href}
                  to={entry.href}
                  onClick={() => setDismissed(true)}
                  className="flex items-center justify-between gap-3 border-b border-rule px-4 py-3 text-ink no-underline transition-colors duration-150 hover:bg-brand-50/40"
                >
                  <span>
                    <span className="block font-display font-semibold text-ink">
                      {entry.name}
                    </span>
                    <span className="mt-0.5 block font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                      {entry.categoryName}
                    </span>
                  </span>
                  <ArrowRight
                    className="size-4 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                </Link>
              ))}
              {matches.length ? (
                <Link
                  className="inline-flex min-h-11 items-center gap-1.5 px-4 py-2 text-sm font-semibold text-brand-600 underline decoration-brand-600/50 underline-offset-[0.2em] hover:text-brand-700 hover:decoration-brand-700"
                  to={href}
                  onClick={() => setDismissed(true)}
                >
                  See all results ({matches.length})
                </Link>
              ) : (
                <p className="px-4 py-3 text-sm text-ink-body">
                  {error
                    ? 'Suggestions could not be loaded.'
                    : entries
                      ? 'No matching guides.'
                      : 'Searching guides…'}{' '}
                  <Link
                    to="/services"
                    className="text-link"
                    onClick={() => setDismissed(true)}
                  >
                    Browse services
                  </Link>
                </p>
              )}
            </div>
          )}
        </div>
        <button type="submit" className={submitClass}>
          Search guides
        </button>
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {term && entries ? `${matches.length} matching guides` : ''}
      </span>
    </form>
  );
}
