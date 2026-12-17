import { useState } from 'react';
import { ArrowRight, ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useServiceCatalog } from '../hooks/useServiceCatalog';
import { useUrlQueryParam } from '../hooks/useUrlQueryParam';
import Section from '../components/ui/Section';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SubNav from '../components/sections/SubNav';
import SEO from '../components/SEO';
import { serviceCategories } from '../data/yamlLoader';
import { searchServices } from '../data/serviceCatalog';
import { serviceTopics } from '../data/serviceMetadata';
import NotFound from './NotFound';

const accessLabels: Record<string, string> = {
  online: 'Access: Online',
  'walk-in': 'Access: Walk-in',
  unknown: 'Access: Not confirmed',
};

const serviceSubNavItems = [
  { label: 'All services', href: '/services' },
  ...serviceCategories.categories.map(item => ({
    label: item.category,
    href: `/services/${item.slug}`,
  })),
];

export default function Services() {
  const { category } = useParams();
  const [params, setParams] = useSearchParams();
  const { entries, error } = useServiceCatalog();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const selectedCategory = category ?? params.get('category') ?? '';
  const urlQuery = params.get('q') ?? '';
  const onlineOnly = params.get('online') === '1';
  const access = params.get('access') ?? '';
  const office = params.get('office') ?? '';
  const audience = params.get('audience') ?? '';
  const topic = params.get('topic') ?? '';

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const [query, setQuery] = useUrlQueryParam(urlQuery, value =>
    update('q', value)
  );

  const categoryData = serviceCategories.categories.find(
    item => item.slug === selectedCategory
  );

  const filters = [
    [
      'category',
      !category ? selectedCategory : '',
      categoryData?.category ?? selectedCategory,
    ],
    ['topic', topic, topic],
    ['access', access, accessLabels[access] ?? access],
    ['office', office, office],
    ['audience', audience, audience],
    ['online', onlineOnly ? '1' : '', 'Online application link'],
  ].filter(([, value]) => value);

  if (category && !categoryData) return <NotFound />;

  const results = searchServices(
    entries ?? [],
    query,
    selectedCategory,
    onlineOnly,
    { access, office, audience, topic }
  );

  const gaps = (entries ?? []).filter(
    item =>
      !item.available &&
      (!selectedCategory || item.categorySlug === selectedCategory)
  );

  return (
    <>
      <SEO
        title={categoryData?.category ?? 'Services'}
        description="Find Angeles City service guides, requirements, forms, and official application links."
      />
      <main id="main-content" className="flex-grow">
        <SubNav label="Service categories" items={serviceSubNavItems} />

        <Section ground="paper" border="bottom" className="py-10 md:py-12">
          <Breadcrumbs className="mb-4" />
          <Heading>{categoryData?.category ?? 'Find a service'}</Heading>
          <Text size="lead" measure className="mb-6">
            {categoryData?.description ??
              'Search the available guides. Requirements and fees retain their source dates; confirm current arrangements with the responsible office.'}
          </Text>

          {!category && (
            <div
              className="topic-links mb-6"
              aria-label="Browse service categories"
            >
              {serviceTopics.map(item => (
                <button
                  type="button"
                  key={item.name}
                  aria-pressed={topic === item.name}
                  onClick={() =>
                    update('topic', topic === item.name ? '' : item.name)
                  }
                >
                  {item.name}
                </button>
              ))}
            </div>
          )}

          <form
            role="search"
            onSubmit={event => event.preventDefault()}
            className="search-panel"
          >
            <div
              className={
                category ? 'grid gap-4' : 'grid gap-4 md:grid-cols-[2fr_1fr]'
              }
            >
              <div>
                <label htmlFor="service-query">Search services</label>
                <input
                  id="service-query"
                  type="search"
                  value={query}
                  onChange={event => setQuery(event.target.value)}
                  placeholder="Permit, cedula, health ID…"
                />
              </div>
              {!category && (
                <div>
                  <label htmlFor="service-category">Category</label>
                  <select
                    id="service-category"
                    value={selectedCategory}
                    onChange={event => update('category', event.target.value)}
                  >
                    <option value="">All categories</option>
                    {serviceCategories.categories.map(item => (
                      <option key={item.slug} value={item.slug}>
                        {item.category}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <button
              type="button"
              className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded-[2px] border px-3.5 text-sm font-semibold text-ink transition-colors duration-150 md:hidden ${
                filtersOpen
                  ? 'border-ink bg-paper-tint'
                  : 'border-control-border bg-paper hover:border-ink hover:bg-paper-subtle'
              }`}
              aria-expanded={filtersOpen}
              aria-controls="service-filters"
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              <span>
                {filtersOpen
                  ? 'Hide filters'
                  : `More filters${filters.length ? ` (${filters.length})` : ''}`}
              </span>
              <ChevronDown
                className={`size-4 transition-transform duration-150 ${
                  filtersOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              id="service-filters"
              className={filtersOpen ? 'block' : 'hidden md:block'}
            >
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                <div>
                  <label htmlFor="service-access">Access</label>
                  <select
                    id="service-access"
                    value={access}
                    onChange={event => update('access', event.target.value)}
                  >
                    <option value="">Any access mode</option>
                    <option value="online">
                      Online application / appointment
                    </option>
                    <option value="walk-in">Walk-in in dated guide</option>
                    <option value="unknown">Access not confirmed</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="service-office">Responsible office</label>
                  <select
                    id="service-office"
                    value={office}
                    onChange={event => update('office', event.target.value)}
                  >
                    <option value="">All offices</option>
                    {[
                      ...new Set(
                        (entries ?? []).flatMap(entry =>
                          entry.office ? [entry.office] : []
                        )
                      ),
                    ]
                      .sort()
                      .map(name => (
                        <option key={name}>{name}</option>
                      ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="service-audience">Who is it for?</label>
                  <select
                    id="service-audience"
                    value={audience}
                    onChange={event => update('audience', event.target.value)}
                  >
                    <option value="">Everyone</option>
                    {[
                      'Residents',
                      'Businesses',
                      'Seniors',
                      'PWDs',
                      'Students',
                    ].map(name => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <p className="mt-4 text-sm text-ink-muted">
                Filters use documented information. Some guides do not yet have
                a confirmed access mode, office, or audience.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-5">
                <label className="mb-0 inline-flex min-h-11 cursor-pointer items-center gap-2 font-normal">
                  <input
                    type="checkbox"
                    checked={onlineOnly}
                    onChange={event =>
                      update('online', event.target.checked ? '1' : '')
                    }
                  />
                  <span>Has an online application link</span>
                </label>
              </div>
            </div>

            {(filters.length > 0 || query) && (
              <div
                className="mt-4 flex flex-wrap items-center gap-2 border-t border-rule pt-4"
                aria-label="Selected filters"
              >
                {filters.map(([key, , label]) => (
                  <button
                    type="button"
                    key={key}
                    aria-label={`Remove ${label} filter`}
                    onClick={() => update(key, '')}
                    className="filter-tag"
                  >
                    <span>{label}</span>
                    <X className="size-3.5 shrink-0" aria-hidden="true" />
                  </button>
                ))}
                <button
                  className="text-link inline-flex min-h-11 items-center rounded-[2px] px-2.5 text-sm font-semibold"
                  type="button"
                  onClick={() => setParams({}, { replace: true })}
                >
                  Clear filters
                </button>
              </div>
            )}
          </form>
        </Section>

        <Section ground="tint">
          {topic === 'Transportation' && (
            <p className="notice notice-caution prose-links mb-6">
              The available transport permit guide is dated. Verified jeepney
              routes and fares are pending.{' '}
              <Link to="/map?layer=jeepney">
                See transport map availability
              </Link>{' '}
              or <Link to="/contact">find official help</Link>.
            </p>
          )}

          {error ? (
            <div role="alert" className="notice notice-error prose-links">
              <Heading level={2} className="mb-2 text-lg md:text-xl">
                Service guides could not be loaded
              </Heading>
              <Text>
                Reload this page to try again, or visit{' '}
                <Link to="/contact">Contact & Help</Link>.
              </Text>
            </div>
          ) : entries === null ? (
            <div role="status" className="notice notice-info">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                Loading
              </p>
              <p className="mt-1 text-sm text-ink">Loading service guides…</p>
            </div>
          ) : (
            <>
              <p
                role="status"
                aria-live="polite"
                className="mb-6 font-mono text-xs font-semibold uppercase tracking-[0.08em] tabular-nums text-ink-muted"
              >
                {results.length} {results.length === 1 ? 'guide' : 'guides'}{' '}
                found
              </p>

              {results.length === 0 ? (
                <div className="border border-rule bg-paper p-6">
                  <Heading level={2} className="mb-2 text-xl">
                    No guides match these filters
                  </Heading>
                  <Text measure>
                    Try a shorter search or clear the filters. Some topics are
                    still awaiting source information.
                  </Text>
                </div>
              ) : (
                <ul className="grid grid-cols-1 gap-px border border-rule bg-rule md:grid-cols-2">
                  {results.map(entry => (
                    <li key={entry.href} className="bg-paper">
                      <Link
                        to={entry.href}
                        state={{
                          serviceResults: {
                            path: category
                              ? `/services/${category}`
                              : '/services',
                            search: params.toString(),
                          },
                        }}
                        className="topic-card justify-between"
                      >
                        <div className="w-full">
                          <span className="mb-2 block font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                            {entry.categoryName}
                            {entry.onlineUrl ? ' · Online portal' : ''}
                          </span>
                          <h2 className="mb-2 font-display text-base font-semibold leading-[1.35] text-ink md:text-[1.0625rem]">
                            {entry.name}
                          </h2>
                          <p className="line-clamp-2 text-sm leading-normal text-ink-muted">
                            {entry.description}
                          </p>
                        </div>
                        <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                          Read guide
                          <ArrowRight
                            className="size-4 shrink-0"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              {gaps.length > 0 && (
                <details className="group mt-10 border border-rule bg-paper p-5 sm:p-6">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-display text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    <span>
                      {gaps.length} topics awaiting source information
                    </span>
                    <ChevronDown
                      className="size-4 shrink-0 text-ink-muted transition-transform duration-150 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-ink-body">
                    These topics are not included in search results because a
                    supported guide is not available yet. This describes our
                    information coverage, not whether the city offers a service.
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-sm text-ink-body">
                    {gaps.map(entry => (
                      <li key={entry.href}>{entry.name}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm">
                    <Link to="/contact" className="text-link font-semibold">
                      Help us improve the available information
                    </Link>
                  </p>
                </details>
              )}
            </>
          )}
        </Section>
      </main>
    </>
  );
}
