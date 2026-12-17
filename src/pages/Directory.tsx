import { ArrowRight } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useUrlQueryParam } from '../hooks/useUrlQueryParam';
import Section from '../components/ui/Section';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SourceLinks from '../components/ui/SourceLinks';
import SubNav from '../components/sections/SubNav';
import SEO from '../components/SEO';
import { cityData, formatNumber } from '../data/cityData';
import {
  directoryEntries,
  directoryHref,
  searchDirectory,
} from '../data/directory';
import { governmentSubNavItems } from '../data/navigation';

export default function Directory({
  barangaysOnly = false,
}: {
  barangaysOnly?: boolean;
}) {
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get('q') ?? '';
  const type = barangaysOnly ? 'Barangay' : (params.get('type') ?? '');
  const sort = params.get('sort') ?? 'name';

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const [query, setQuery] = useUrlQueryParam(urlQuery, value =>
    update('q', value)
  );
  const entries = searchDirectory(query, type);
  entries.sort((a, b) =>
    sort === 'code' ? a.id.localeCompare(b.id) : a.name.localeCompare(b.name)
  );
  const types = [...new Set(directoryEntries.map(item => item.type))];

  return (
    <>
      <SEO
        title={barangaysOnly ? 'Barangays' : 'City directory'}
        description="Search available Angeles City barangay, school, health-unit, and office records with their sources."
      />
      <main id="main-content" className="flex-grow">
        <SubNav label="Government sections" items={governmentSubNavItems} />

        <Section ground="paper" border="bottom" className="py-10 md:py-12">
          <Breadcrumbs className="mb-4" />
          <Heading>
            {barangaysOnly ? 'The 33 barangays of Angeles' : 'City directory'}
          </Heading>
          <Text size="lead" measure className="mb-0">
            Find a barangay, school, health unit, or city office in the
            available records. Coverage is partial. Source years, missing
            addresses, and service limits are shown with each entry.
          </Text>
          {barangaysOnly && (
            <Text measure className="mt-4 mb-0 text-sm text-ink-muted">
              PSA list dated 31 July 2025, with 2024 census counts. Open a
              barangay for its PSGC code, population, and qualified official
              record.
            </Text>
          )}
        </Section>

        <Section ground="tint" border="bottom">
          <div className="search-panel mb-6 grid gap-5 md:grid-cols-[2fr_1fr]">
            <div>
              <label htmlFor="directory-query">
                Search names, locations, or IDs
              </label>
              <input
                id="directory-query"
                type="search"
                value={query}
                onChange={event => setQuery(event.target.value)}
                placeholder="Balibago, school name, or PSGC…"
              />
            </div>
            {!barangaysOnly ? (
              <div>
                <label htmlFor="directory-type">Record type</label>
                <select
                  id="directory-type"
                  value={type}
                  onChange={event => update('type', event.target.value)}
                >
                  <option value="">All record types</option>
                  {types.map(value => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label htmlFor="barangay-sort">Sort by</label>
                <select
                  id="barangay-sort"
                  value={sort}
                  onChange={event => update('sort', event.target.value)}
                >
                  <option value="name">Barangay name</option>
                  <option value="code">PSGC code</option>
                </select>
              </div>
            )}
          </div>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <p
              role="status"
              aria-live="polite"
              className="font-mono text-xs font-medium uppercase tracking-[0.08em] tabular-nums text-ink-muted"
            >
              {entries.length} {entries.length === 1 ? 'record' : 'records'}{' '}
              found
            </p>
            {(query || (!barangaysOnly && type) || sort !== 'name') && (
              <button
                type="button"
                onClick={() => setParams({})}
                className="action-button action-button-ghost"
              >
                Clear filters
              </button>
            )}
          </div>

          {entries.length === 0 ? (
            <div className="notice notice-info">
              <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.08em]">
                No matches
              </p>
              <Heading level={2} className="mb-2 text-lg md:text-xl">
                No records match
              </Heading>
              <Text measure className="text-info-ink">
                Try another name, PSGC code, or clear the filters.
              </Text>
            </div>
          ) : barangaysOnly ? (
            <>
              <div className="border border-b-0 border-rule bg-paper-subtle px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                <p>2024 POPCEN counts · PSA barangay list dated 31 July 2025</p>
                <p className="mt-1 text-ink sm:hidden">
                  Swipe table sideways to view all columns →
                </p>
              </div>
              <div
                className="table-scroll"
                role="region"
                aria-label="Barangay census table"
                tabIndex={0}
              >
                <table className="records-table">
                  <caption className="sr-only">
                    2024 POPCEN counts · PSA barangay list dated 31 July 2025
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Barangay</th>
                      <th scope="col">PSGC identifier</th>
                      <th scope="col">Census population</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entries.map(item => {
                      const barangayPopulation = cityData.barangays.find(
                        record => record.id === item.id
                      )?.population;
                      return (
                        <tr key={item.id}>
                          <th scope="row">
                            <Link
                              to={directoryHref(item)}
                              className="text-link font-display text-base font-semibold"
                            >
                              {item.name}
                            </Link>
                          </th>
                          <td className="font-mono text-sm tabular-nums text-ink-body">
                            {item.id}
                          </td>
                          <td className="font-display font-semibold tabular-nums text-ink">
                            {barangayPopulation !== undefined
                              ? formatNumber(barangayPopulation)
                              : '—'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <SourceLinks ids={cityData.profile.sourceIds} />
            </>
          ) : (
            <div className="divide-y divide-rule border border-rule bg-paper">
              {entries.map(item => (
                <article
                  key={`${item.type}-${item.id}`}
                  className="px-5 py-5 sm:px-6"
                >
                  <p className="mb-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                    {item.type}
                  </p>
                  <Heading level={2} className="mb-2 text-lg md:text-xl">
                    <Link
                      to={directoryHref(item)}
                      className="text-link inline-flex items-center gap-2"
                    >
                      <span>{item.name}</span>
                      <ArrowRight
                        className="size-4 shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  </Heading>
                  <Text measure className="text-sm text-ink-body">
                    {item.details}
                  </Text>
                  <SourceLinks ids={item.sourceIds} />
                </article>
              ))}
            </div>
          )}
        </Section>
      </main>
    </>
  );
}
